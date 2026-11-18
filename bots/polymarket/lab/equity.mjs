import {localDay} from '../store.mjs';
export const EQUITY=Object.freeze({version:'equity-sim-v1',bankroll:100,notional:1,feeReserve:.01,slippage:.001,maxExposure:2.04,dailyLoss:2.04,cooldown:3600,live:false});
const SYMBOLS={'etf-dip':'SPY',news:'QQQ'},ids=Object.keys(SYMBOLS);
const positive=x=>Number.isFinite(x)&&x>0;
const round=n=>Math.round(n*100)/100;
const up=n=>Math.ceil((n-1e-10)*100)/100;
const down=n=>Math.floor((n+1e-10)*100)/100;
export function alpacaReader(env,fetcher=fetch) {
 return async(path)=>{
  const u=new URL(path,path.startsWith('/v2/stocks/')?'https://data.alpaca.markets':'https://paper-api.alpaca.markets');
  if(u.username||u.password)throw Error('URL credentials are not allowed');
  if(!((u.origin==='https://paper-api.alpaca.markets'&&['/v2/account','/v2/clock','/v2/assets/SPY','/v2/assets/QQQ'].includes(u.pathname))||(u.origin==='https://data.alpaca.markets'&&['/v2/stocks/quotes/latest','/v2/stocks/bars'].includes(u.pathname))))throw Error('Only paper-account and market-data reads are allowed');
  if(!env.ALPACA_PAPER_KEY||!env.ALPACA_PAPER_SECRET)throw Error('Save both ALPACA_PAPER_KEY and ALPACA_PAPER_SECRET as Worker secrets');
  const r=await fetcher(u.href,{method:'GET',redirect:'manual',credentials:'omit',signal:AbortSignal.timeout(8000),headers:{Accept:'application/json','User-Agent':'NomadPaperBot/1.0','APCA-API-KEY-ID':env.ALPACA_PAPER_KEY,'APCA-API-SECRET-KEY':env.ALPACA_PAPER_SECRET}});
  if(!r.ok)throw Error(r.status===401||r.status===403?'Alpaca authentication or data permission failed (HTTP '+r.status+'); check the saved PAPER credentials':'Alpaca '+u.pathname+' returned HTTP '+r.status);
  return r.json();
 };
}
export class EquityStore {
 constructor(db){this.db=db;}
 stmt(sql,...a){return this.db.prepare(sql).bind(...a);}
 async init(){for(const sql of [
  'CREATE TABLE IF NOT EXISTS equity_sim_state (id INTEGER PRIMARY KEY CHECK(id=1),at REAL NOT NULL,data TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS equity_sim_events (id TEXT PRIMARY KEY,at REAL NOT NULL,data TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS equity_sim_lock (id INTEGER PRIMARY KEY CHECK(id=1),owner TEXT NOT NULL,expires REAL NOT NULL)'
 ])await this.db.prepare(sql).run();}
 async latest(){const row=await this.db.prepare('SELECT data FROM equity_sim_state WHERE id=1').first();return row?JSON.parse(row.data):null;}
 async lock(owner,now){return (await this.stmt('INSERT INTO equity_sim_lock(id,owner,expires) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET owner=excluded.owner,expires=excluded.expires WHERE equity_sim_lock.expires<?',owner,now+50,now).run()).meta.changes===1;}
 async unlock(owner){await this.stmt('DELETE FROM equity_sim_lock WHERE owner=?',owner).run();}
 async save(state,owner,events=[]){
  const guard=' WHERE EXISTS(SELECT 1 FROM equity_sim_lock WHERE owner=? AND expires>?)';
  const statements=[this.stmt('INSERT INTO equity_sim_state(id,at,data) SELECT 1,?,?'+guard+' ON CONFLICT(id) DO UPDATE SET at=excluded.at,data=excluded.data',state.at,JSON.stringify(state),owner,state.at),...events.map(e=>this.stmt('INSERT OR IGNORE INTO equity_sim_events(id,at,data) SELECT ?,?,?'+guard,e.id,state.at,JSON.stringify(e),owner,state.at))];
  const result=await this.db.batch(statements);if(result[0].meta.changes!==1)throw Error('Equity scan lease expired; no results committed');
 }
}
export function initial(now){return {version:EQUITY.version,mode:'PAPER',liveEnabled:false,at:now,started:now,connected:false,config:EQUITY,accounts:Object.fromEntries(ids.map(id=>[id,{symbol:SYMBOLS[id],bankroll:100,realized:0,total:0,settled:0,position:null,lastExit:0,dayPnl:0,cash:100,openCost:0,unrealized:0,day:localDay(now)}])),trades:[],messages:{},newsUsed:[]};}
export function marketSnapshot(quotes,bars,symbol,now,allowQuoteOnly=false){
 const q=quotes?.quotes?.[symbol],ask=Number(q?.ap),bid=Number(q?.bp),at=Date.parse(q?.t)/1000;
 if(!positive(ask)||!positive(bid)||ask<=bid||!Number.isFinite(at)||at>now+1||now-at>30)throw Error(symbol+' IEX quote missing or stale');
 const completed=(bars?.bars?.[symbol]||[]).map(b=>({end:Date.parse(b.t)/1000+60,close:Number(b.c)})).filter(b=>b.end<=now).sort((a,b)=>a.end-b.end);
 const last=completed.slice(-30);
 if(last.length<30||last.some((b,i)=>!positive(b.close)||!Number.isFinite(b.end)||(i&&b.end-last[i-1].end!==60))||now-last.at(-1).end>120){if(allowQuoteOnly)return {symbol,ask,bid,at,bars:[],average:null,historyError:symbol+' needs 30 continuous completed IEX bars'};throw Error(symbol+' needs 30 continuous completed IEX bars');}
 return {symbol,ask,bid,at,bars:completed,average:last.reduce((s,b)=>s+b.close,0)/30};
}
export function newsSignal(news,snapshot,state,now){
 if(!news||!Number.isFinite(news.checkedAt)||now-news.checkedAt>1800)return null;
 for(const a of news.articles||[]){
  if(!Number.isFinite(a.published)||a.published<state.started||a.published>now||now-a.published>3600||state.newsUsed.includes(a.link))continue;
  if(!/^https:\/\/www\.federalreserve\.gov\/newsevents\/pressreleases\/monetary[0-9]+[a-z]\.htm$/.test(a.link)||!/Federal Open Market|FOMC|interest rate|policy rate/i.test(a.title))continue;
  const before=snapshot.bars.filter(b=>b.end<=a.published).at(-1),after=snapshot.bars.at(-1);
  if(!before||a.published-before.end>180||!after||after.end<a.published+180||now-after.end>120)continue;
  // Explicit forward paper hypothesis: long QQQ only after a fresh monetary release
  // and a >=0.3% positive move from the last completed pre-announcement bar.
  if(after.close>=before.close*1.003&&snapshot.bid>=before.close*1.003)return a;
 }
 return null;
}
export function processMarkets(state,snapshots,news,now){
 const events=[];state.at=now;
 for(const id of ids){const a=state.accounts[id];if(a.day!==localDay(now)){a.day=localDay(now);a.dayPnl=0;}}
 for(const id of ids){
  const a=state.accounts[id],q=snapshots[id];
  if(!q){state.messages[id]='Waiting for valid current IEX quotes and bars';continue;}
  const p=a.position;
  if(p){
   const exitPrice=q.bid*(1-EQUITY.slippage),proceeds=down(p.quantity*exitPrice-EQUITY.feeReserve),pnl=round(proceeds-p.cost);
   a.unrealized=pnl;
   const target=id==='news'?.01:.03,stop=id==='news'?.01:.02;
   const timed=id==='news'&&now-p.opened>=3600;
   if(proceeds>=p.cost*(1+target)||q.bid<=p.entryPrice*(1-stop)||timed){
    const reason=timed?'One-hour news holding limit':pnl>0?'Profit target after modeled costs':'Price-loss exit';
    const trade={...p,closed:now,exitPrice,proceeds,pnl,reason};a.realized=round(a.realized+pnl);a.dayPnl=round(a.dayPnl+pnl);a.settled++;a.lastExit=now;a.position=null;a.unrealized=0;state.trades=state.trades.filter(t=>t.id!==p.id);state.trades.unshift(trade);events.push({...trade,id:p.id+':close'});state.messages[id]=reason+': $'+pnl.toFixed(2);
   }else state.messages[id]='Holding '+a.symbol+' practice position; checking exits';
   continue;
  }
  if(!positive(q.average)){state.messages[id]=q.historyError||'Waiting for completed bar history';continue;}
  if(now-a.lastExit<EQUITY.cooldown){state.messages[id]='One-hour cooldown after exit';continue;}
  const article=id==='news'?newsSignal(news,q,state,now):null;
  if(id==='etf-dip'&&q.ask>q.average*.98){state.messages[id]='Waiting for SPY 2% below its 30-minute average';continue;}
  if(id==='news'&&!article){state.messages[id]='Waiting for a new qualifying Fed announcement and 0.3% positive price confirmation';continue;}
  const quantity=Math.floor(EQUITY.notional/(q.ask*(1+EQUITY.slippage))*1e9)/1e9,entryPrice=q.ask*(1+EQUITY.slippage),cost=up(quantity*entryPrice+EQUITY.feeReserve);
  if(!positive(quantity)||cost>1.01){state.messages[id]='Practice cost cap failed';continue;}
  const exposure=Object.values(state.accounts).reduce((s,x)=>s+(x.position?.cost||0),0),dayPnl=Object.values(state.accounts).reduce((s,x)=>s+x.dayPnl,0);
  if(exposure+cost>EQUITY.maxExposure+1e-9||dayPnl-exposure-cost < -EQUITY.dailyLoss-1e-9||100+a.realized<cost){state.messages[id]='ETF/news shared practice risk limit reached';continue;}
  const pnew={id:id+':'+Math.floor(now/60),strategy:id,symbol:q.symbol,opened:now,quantity,entryPrice,cost,feeReserve:EQUITY.feeReserve,version:EQUITY.version,evidence:{bid:q.bid,ask:q.ask,quoteAt:q.at,average:q.average,article:article?{title:article.title,link:article.link,published:article.published}:null,source:'Alpaca IEX',fill:'App simulation, not an Alpaca order',config:EQUITY}};
  a.position=pnew;a.total++;a.unrealized=round(down(quantity*q.bid*(1-EQUITY.slippage)-EQUITY.feeReserve)-cost);state.trades.unshift(pnew);events.push({...pnew,id:pnew.id+':buy'});if(article)state.newsUsed.push(article.link);state.messages[id]='APP PAPER BUY '+q.symbol+': $'+cost.toFixed(2)+' including modeled cost reserve';
 }
 // Keep full events in D1; only the recent display list is capped.
 state.trades=state.trades.slice(0,50);
 for(const a of Object.values(state.accounts)){a.openCost=a.position?.cost||0;a.cash=round(100+a.realized-a.openCost);if(!a.position)a.unrealized=0;}
 return events;
}
export async function runEquity(env,news,{read=alpacaReader(env),now=()=>Date.now()/1000}={}){
 const store=new EquityStore(env.DB);await store.init();const owner=crypto.randomUUID();if(!await store.lock(owner,now()))return {skipped:true};
 let state;
 try{
  state=await store.latest()||initial(now());
  if(state.lastCompletedMinute>=Math.floor(now()/60))return state;
  state.at=now();state.keySaved=!!env.ALPACA_PAPER_KEY;state.secretSaved=!!env.ALPACA_PAPER_SECRET;state.messages={};state.dataIssues={};state.error=null;
  try{
   if(!state.keySaved||!state.secretSaved)throw Error('Save both ALPACA_PAPER_KEY and ALPACA_PAPER_SECRET as Worker secrets');
   const [account,clock]=await Promise.all([read('/v2/account'),read('/v2/clock')]);
   if(account.status!=='ACTIVE'||account.trading_blocked||account.account_blocked||account.trade_suspended_by_user)throw Error('Alpaca paper account is not active for trading');
   const clockAt=Date.parse(clock.timestamp)/1000;if(!Number.isFinite(clockAt)||Math.abs(now()-clockAt)>90||typeof clock.is_open!=='boolean')throw Error('Alpaca market clock missing or stale');
   state.connected=true;state.checkedAt=now();state.marketOpen=clock.is_open;state.nextOpen=Date.parse(clock.next_open)/1000;state.execution='APP SIMULATION';
   if(!clock.is_open){
    if(!state.dataAccessCheckedAt||now()-state.dataAccessCheckedAt>=900){
     const [assets,quotes]=await Promise.all([Promise.all([read('/v2/assets/SPY'),read('/v2/assets/QQQ')]),read('/v2/stocks/quotes/latest?symbols=SPY,QQQ&feed=iex')]);
     if(assets.some((a,i)=>a.symbol!==SYMBOLS[ids[i]]||a.status!=='active'||a.tradable!==true||a.fractionable!==true)||!quotes.quotes?.SPY||!quotes.quotes?.QQQ)throw Error('Paper account authenticated, but ETF eligibility or IEX quote access is not verified');
     state.dataAccessVerified=true;state.dataAccessCheckedAt=now();
    }
    for(const id of ids){state.messages[id]='Connected to Alpaca paper data; waiting for the regular market session';state.accounts[id].unrealized=null;}state.at=now();state.lastCompletedMinute=Math.floor(state.at/60);await store.save(state,owner);return state;}
   const params='symbols=SPY,QQQ&feed=iex';
   const [assets,quotes,bars]=await Promise.all([Promise.all([read('/v2/assets/SPY'),read('/v2/assets/QQQ')]),read('/v2/stocks/quotes/latest?'+params),read('/v2/stocks/bars?'+params+'&timeframe=1Min&sort=desc&limit=1000&start='+new Date((Math.floor(now()/60)*60-4*3600)*1000).toISOString()+'&end='+new Date(Math.floor(now()/60)*60000).toISOString())]);
   state.dataAccessVerified=true;state.dataAccessCheckedAt=now();const snapshots={};
   for(const [i,id] of ids.entries()){
    try{const asset=assets[i];if(asset.symbol!==SYMBOLS[id]||asset.status!=='active'||asset.tradable!==true||asset.fractionable!==true)throw Error(SYMBOLS[id]+' must be tradable and fractionable');snapshots[id]=marketSnapshot(quotes,bars.next_page_token?{bars:{}}:bars,SYMBOLS[id],now(),true);}catch(e){state.messages[id]=e.message;state.dataIssues[id]=e.message;}
   }
   const previousMessages={...state.messages};const events=processMarkets(state,snapshots,news,now());for(const id of ids)if(previousMessages[id])state.messages[id]=previousMessages[id];state.at=now();state.lastCompletedMinute=Math.floor(state.at/60);await store.save(state,owner,events);return state;
  }catch(error){
   state.at=now();state.error=String(error.message||'Equity data check failed').slice(0,220);state.connected=false;for(const id of ids){state.messages[id]=state.error;state.accounts[id].unrealized=null;}state.lastCompletedMinute=Math.floor(state.at/60);await store.save(state,owner);return state;
  }
 }finally{await store.unlock(owner);}
}
