import {STRATEGIES,CONTROL} from './strategies.mjs';
import {runCrypto} from './paper.mjs';
import {runEquity} from './equity.mjs';
const COINBASE='https://api.exchange.coinbase.com';
const FED='https://www.federalreserve.gov/feeds/press_all.xml';
export async function readPublic(url,fetcher=fetch) {
 const u=new URL(url);
 if(u.username||u.password) throw Error('Credentials are not allowed');
 if(!((u.origin===COINBASE&&/^\/products\/BTC-USD(?:\/ticker|\/candles)?$/.test(u.pathname))||u.href===FED)) throw Error('Unapproved data source');
 const r=await fetcher(u.href,{method:'GET',redirect:'manual',credentials:'omit',signal:AbortSignal.timeout(8000),headers:{Accept:u.href===FED?'application/rss+xml':'application/json','Cache-Control':'no-cache','User-Agent':'NomadPaperBot/1.0'}});
 if(!r.ok) {const detail=(await r.text()).slice(0,160).replace(/[\r\n]/g,' ');throw Error(u.pathname+' returned HTTP '+r.status+': '+detail);}
 return u.href===FED?r.text():r.json();
}
const positive=x=>Number.isFinite(x)&&x>0;
export function cryptoObservation(product,ticker,rows,now,anchor) {
 const bid=Number(ticker.bid),ask=Number(ticker.ask),at=Date.parse(ticker.time)/1000;
 if(product.id!=='BTC-USD'||product.status!=='online'||product.trading_disabled||product.cancel_only||product.auction_mode) throw Error('BTC product is not available');
 if(!positive(bid)||!positive(ask)||ask<=bid||!Number.isFinite(at)||at>now+1||now-at>10) throw Error('Crypto quote missing or stale');
 const minimum=Number(product.min_market_funds),step=Number(product.base_increment);
 if(!positive(minimum)||!positive(step)) throw Error('Exchange minimums missing');
 if(!Array.isArray(rows)) throw Error('Candle response missing');
 const bars=rows.filter(r=>Array.isArray(r)&&Number(r[0])+60<=now).map(r=>({end:Number(r[0])+60,close:Number(r[4])})).sort((a,b)=>a.end-b.end).slice(-30);
 if(bars.length!==30||bars.some((b,i)=>!positive(b.close)||!Number.isFinite(b.end)||(i&&b.end-bars[i-1].end!==60))||now-bars.at(-1).end>120) throw Error('Thirty recent continuous completed candles required');
 const mean=bars.reduce((s,b)=>s+b.close,0)/30;
 const savedAnchor=positive(anchor)?anchor:ask;
 return {source:'Coinbase Exchange public data',symbol:'BTC-USD',at,bid,ask,minimumNotional:minimum,quantityStep:step,anchor:savedAnchor,average:mean,dipSignal:ask<=mean*.97,gridSignal:ask<=savedAnchor*.97,
  budgetFitsBeforeFees:minimum<CONTROL.unitDollars,
  tradingBlock:minimum>=CONTROL.unitDollars?'Venue minimum is $'+minimum.toFixed(2)+' before fees; a $1 total budget cannot cover an order plus fees.':'An account-specific fee rate and execution adapter are still required.',
  executionVerified:false};
}
function decode(s) {
 return String(s).replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/,'$1').replace(/&#(x[0-9a-f]+|[0-9]+);/gi,(_,n)=>{const code=n[0].toLowerCase()==='x'?parseInt(n.slice(1),16):Number(n);return code>0&&code<=0x10ffff?String.fromCodePoint(code):'';}).replace(/&(amp|lt|gt|quot|apos);/g,(_,n)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[n])).trim();
}
export function newsObservation(xml,now) {
 if(typeof xml!=='string'||xml.length>500000||!/<rss[\s>]/i.test(xml)) throw Error('Invalid RSS feed');
 const articles=[];
 for(const match of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
  const tag=name=>decode(match[1].match(new RegExp('<'+name+'[^>]*>([\\s\\S]*?)</'+name+'>','i'))?.[1]||'');
  const title=tag('title').slice(0,400),link=tag('link'),published=Date.parse(tag('pubDate'))/1000;
  let url;try{url=new URL(link);}catch{continue;}
  if(url.origin!=='https://www.federalreserve.gov'||!title||!Number.isFinite(published)||published>now+300) continue;
  if(!articles.some(a=>a.link===url.href)) articles.push({title,link:url.href,published});
 }
 if(!articles.length) throw Error('No valid official releases in feed');
 return {source:'Federal Reserve official RSS',checkedAt:now,articles:articles.sort((a,b)=>b.published-a.published).slice(0,5),tradingEnabled:false};
}
export class LabStore {
 constructor(db){this.db=db;}
 async init(){await this.db.prepare('CREATE TABLE IF NOT EXISTS lab_status (id INTEGER PRIMARY KEY CHECK(id=1), at REAL NOT NULL, data TEXT NOT NULL)').run();}
 async latest(){const row=await this.db.prepare('SELECT data FROM lab_status WHERE id=1').first();return row?JSON.parse(row.data):null;}
 async save(data){await this.db.prepare('INSERT INTO lab_status(id,at,data) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET at=excluded.at,data=excluded.data WHERE excluded.at>lab_status.at').bind(data.at,JSON.stringify(data)).run();}
}
export async function runLab(env,{read=readPublic,now=()=>Date.now()/1000}={}) {
 const store=new LabStore(env.DB);await store.init();
 const previous=await store.latest(),began=now();
 const feedDue=!previous?.news?.checkedAt||began-previous.news.checkedAt>=900;
 const outcomes=await Promise.allSettled([
  Promise.all([read(COINBASE+'/products/BTC-USD'),read(COINBASE+'/products/BTC-USD/ticker'),read(COINBASE+'/products/BTC-USD/candles?granularity=60&start='+new Date((Math.floor(began/60)*60-3600)*1000).toISOString()+'&end='+new Date(Math.floor(began/60)*60000).toISOString())]).then(([p,t,c])=>cryptoObservation(p,t,c,now(),previous?.crypto?.anchor??previous?.savedAnchor)),
  feedDue?read(FED).then(xml=>newsObservation(xml,now())):Promise.resolve(previous.news)
 ]);
 const result={version:'lab-watch-v1',mode:'PAPER',liveEnabled:false,at:now(),crypto:outcomes[0].status==='fulfilled'?outcomes[0].value:null,cryptoError:outcomes[0].status==='rejected'?String(outcomes[0].reason.message).slice(0,180):null,
  news:outcomes[1].status==='fulfilled'?outcomes[1].value:null,newsError:outcomes[1].status==='rejected'?String(outcomes[1].reason.message).slice(0,180):null};
 // Retain a grid anchor through source outages without showing an old quote as fresh.
 if(!result.crypto&&previous?.crypto?.anchor) result.savedAnchor=previous.crypto.anchor;
 if(!result.crypto&&previous?.savedAnchor) result.savedAnchor=previous.savedAnchor;
 try {result.paper=await runCrypto(env.DB,result.crypto,now());}catch(error){result.paperError=String(error.message).slice(0,180);result.paper=previous?.paper??null;}
 try{result.equity=await runEquity(env,result.news,{now});}catch(error){result.equity=previous?.equity??null;result.equityError=String(error.message||'Equity scan failed').slice(0,180);}
 await store.save(result);return result;
}
export function appState(lab,polymarket,now) {
 const fresh=lab&&now-lab.at<=180&&now>=lab.at-1;
 const quote=fresh&&lab.crypto&&now-lab.crypto.at<=180?{...lab.crypto,gridSignal:lab.crypto.ask<=(lab.paper?.anchor??lab.crypto.anchor)*.97}:null;
 return {mode:'PAPER',liveEnabled:false,at:now,lastScan:lab?.at??null,positionSizing:{polymarketMaxCost:1,cryptoNotional:2,cryptoMaxCost:2.04},
  strategies:STRATEGIES.map(s=>{
   let state,message;
   if(s.id==='prediction'){const last=polymarket.latest;state=last&&now-last.at<=180?(last.healthy?'PAPER RUNNING':'DATA CHECK'):'WAITING FOR SCAN';message=last?.message||'Waiting for saved Polymarket status';}
   else if(s.id==='etf-dip'||s.id==='news'){const e=lab?.equity,active=fresh&&e&&now-e.at<=180&&!lab.equityError;state=active&&e.connected?(e.marketOpen?(e.dataIssues?.[s.id]?'DATA CHECK':'PAPER RUNNING'):'WAITING FOR MARKET OPEN'):e?.keySaved&&e?.secretSaved?'DATA CHECK':'NEEDS CONNECTION';message=lab?.equityError||e?.messages?.[s.id]||'Waiting for the first Alpaca connection check';}
   else{const active=fresh&&lab.paper&&now-lab.paper.at<=180&&!lab.paperError;state=active?(quote?'PAPER RUNNING':'DATA CHECK'):'WAITING FOR PAPER SCAN';message=lab?.paperError||lab?.cryptoError||lab?.paper?.messages?.[s.id]||'Waiting for the paper engine to start';}
   const account=lab?.paper?.stats?.[s.id]??lab?.equity?.accounts?.[s.id];
   return {id:s.id,name:s.name,state,message,realizedPnl:s.id==='prediction'?polymarket.stats?.realized??null:account?.realized??null,recordedTrades:s.id==='prediction'?polymarket.stats?.total??0:account?.total??0,paperAccount:account??null};
  }),equity:lab?.equity??null,equityError:lab?.equityError??null,paper:lab?.paper??null,paperError:lab?.paperError??null,crypto:quote,cryptoError:lab?.cryptoError??null,news:lab?.news??null,newsError:lab?.newsError??null,
  portfolio:{sharedTradingEnabled:false,note:'Crypto wallets share a $6.12 exposure/loss reserve. ETF/news wallets separately share $2.04. Polymarket retains its existing limits.'}};
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>Number.isFinite(n)?'$'+n.toFixed(2):'Not started';
const time=n=>n?new Date(n*1000).toLocaleString('en-US',{timeZone:'America/New_York'})+' ET':'Waiting for first scan';
export function appDashboard(state) {
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="60"><title>Nomad Strategy Lab</title><style>
 :root{font-family:system-ui,sans-serif;color-scheme:dark;background:#0b1220;color:#e9eff8}*{box-sizing:border-box}body{margin:0}main{max-width:1000px;margin:auto;padding:24px 16px 48px}h1{font-size:clamp(27px,7vw,40px);margin:8px 0}h2{font-size:20px}p{line-height:1.6}a{color:#91c9ff}.muted,small{color:#afbed1}.notice{background:#142b43;border-left:3px solid #79baff;padding:15px;border-radius:9px;margin:24px 0}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.card,section{background:#121e31;border:1px solid #2a3b54;border-radius:14px;padding:20px}.tag{display:inline-block;font-size:11px;letter-spacing:.06em;border:1px solid #42617e;border-radius:99px;padding:6px 9px;color:#bcdcff}.metrics{display:flex;gap:24px;flex-wrap:wrap;margin-top:18px}.metrics strong{display:block;font-size:22px}section{margin-top:18px}li{margin:14px 0;line-height:1.5}.price{font-size:26px}footer{margin-top:25px;font-size:13px;line-height:1.6}@media(max-width:650px){.grid{grid-template-columns:1fr}.card{padding:18px}}
 </style></head><body><main><small>YOUR CLOUD-HOSTED PRACTICE APP</small><h1>Nomad Strategy Lab</h1><p>Five strategies. One place to see what each is doing.</p><span class="tag">PAPER ONLY · NO DEPOSIT NEEDED</span>
 <div class="notice">No real money is in use. The engines record practice trades automatically when their entry rules qualify. Crypto tests use $2 of pretend money per purchase plus modeled costs, up to $2.04; Polymarket keeps its $1 cap.<br><small>Last app scan: ${esc(time(state.lastScan))}. This page refreshes every minute.</small></div>
 <div class="grid">${state.strategies.map(s=>`<article class="card"><span class="tag">${esc(s.state)}</span><h2>${esc(s.name)}</h2><p>${esc(s.message)}</p><div class="metrics"><div><small>Realized paper result</small><strong>${money(s.realizedPnl)}</strong></div><div><small>Paper entries recorded</small><strong>${s.recordedTrades}</strong></div></div>${s.paperAccount?`<p><small>Pretend cash: ${money(s.paperAccount.cash)} · Open cost: ${money(s.paperAccount.openCost)}<br>Open-position P/L: ${money(s.paperAccount.unrealized)} · Started with $100</small></p>`:''}${s.id==='prediction'?'<p><a href="/polymarket">Open Polymarket trades and risk review →</a></p>':''}</article>`).join('')}</div>
 <section><h2>Shared crypto price watch</h2>${state.crypto?`<div class="price">BTC ${money(state.crypto.bid)} bid / ${money(state.crypto.ask)} ask</div><p>Thirty-minute average: ${money(state.crypto.average)}<br>Grid starting price: ${money(state.paper?.anchor??state.crypto.anchor)}<br>3% dip condition: ${state.crypto.dipSignal?'reached':'waiting'} · First 3% grid level: ${state.crypto.gridSignal?'reached':'waiting'}</p><small>${esc(state.crypto.source)} · Quote time: ${esc(time(state.crypto.at))}. A price condition alone is not a recorded trade. The grid starts one practice position and adds at 3% and 6% below its saved starting price.</small>`:'<p>Waiting for fresh, valid quotes and completed candles.</p>'}</section>
 <section><h2>Crypto practice trades</h2><p class="muted">$100 pretend wallet per strategy. Modeled costs: 0.6% fee and 0.1% slippage each way, rounded against the trader. These are simulation assumptions, not your account’s verified fees. The two crypto strategies share a $6.12 exposure cap. No fresh data means no orders. The grid starts at the current price and adds at 3% and 6% below its anchor. The dip buyer waits for 3% below the 30-minute average. Profit exits target 4% for the grid and 5% for dips after costs; loss exits trigger at observed price drops of 4% and 3%. Prices are checked each minute, so exits can overshoot. Simulated fills do not reproduce actual order queues or liquidity.</p>${state.paper?.trades?.length?`<ul>${state.paper.trades.slice(0,20).map(t=>`<li><strong>${esc(t.strategy==='crypto-grid'?'Grid':'Dip buyer')}</strong> · ${esc(time(t.opened))}<br>Bought ${t.quantity.toFixed(8)} BTC for ${money(t.cost)} · ${t.closed?`Sold for ${money(t.proceeds)} at ${esc(time(t.closed))}: ${money(t.pnl)} realized (${esc(t.exit_reason)})`:`Open · purchase price ${money(t.entry_price)}`}</li>`).join('')}</ul>`:'<p>Waiting for the first qualifying paper entry. No trades are invented to fill this list.</p>'}</section>
 <section><h2>Official news</h2><p class="muted">The news watcher checks Federal Reserve releases about every 15 minutes. The paper news test buys QQQ only after a new monetary announcement and a 0.3% rise from its pre-announcement price. This is an unvalidated test rule, not proven predictive value.</p>${state.news?`<small>Feed last checked: ${esc(time(state.news.checkedAt))}${state.newsError?' · Latest check failed':''}</small><ul>${state.news.articles.map(a=>`<li><a href="${esc(a.link)}" rel="noreferrer">${esc(a.title)}</a><br><small>${esc(time(a.published))}</small></li>`).join('')}</ul>`:'<p>Waiting for the first official feed check.</p>'}</section>
 <section><h2>ETF and news practice trades</h2><p>Alpaca connection: <strong>${state.equity?.connected&&state.equity?.dataAccessVerified?'Verified paper account and IEX data':'Waiting for verification'}</strong>${state.equity?.nextOpen&&!state.equity?.marketOpen?`<br>Next regular market open: ${esc(time(state.equity.nextOpen))}`:''}</p><p class="muted">These are app simulations using Alpaca IEX quotes, not orders in your Alpaca dashboard. Each strategy has a $100 pretend wallet and targets $1 purchases plus a 1¢ modeled cost reserve; slippage is modeled at 0.1% each way. IEX covers one exchange. Real fills and fees can differ.</p><p class="muted">ETF: SPY 2% below its 30-minute average; exits at 3% profit after modeled costs or a 2% observed price drop. News: qualifying Fed release plus positive price confirmation; exits at 1% profit, a 1% price drop, or one hour. Scans run only during the regular session; gaps can overshoot exits. One position per strategy, a shared $2.04 exposure/loss reserve, and a one-hour cooldown after exits.</p>${state.equity?.trades?.length?`<ul>${state.equity.trades.slice(0,20).map(t=>`<li><strong>${esc(t.strategy==='news'?'News test':'ETF dip')} · ${esc(t.symbol)}</strong> · ${esc(time(t.opened))}<br>Practice purchase ${money(t.cost)} · ${t.closed?`Sold for ${money(t.proceeds)}; result ${money(t.pnl)} (${esc(t.reason)})`:'Open position'}</li>`).join('')}</ul>`:'<p>No ETF/news practice entries yet. Waiting is part of the test.</p>'}</section>
 <footer>Your phone and computer can be off while the scheduled scans run. No automatic switch to real money is built in.<br><a href="/api/app">App status data</a> · <a href="/polymarket">Original Polymarket dashboard</a></footer></main></body></html>`;
}
