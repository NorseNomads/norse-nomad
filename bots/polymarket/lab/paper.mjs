import {localDay} from '../store.mjs';
export const PAPER = Object.freeze({version:'crypto-paper-v1',bankroll:100,notional:2,maxCost:2.04,feeRate:.006,slippageRate:.001,cryptoExposure:6.12,dailyLoss:6.12,cooldown:3600,gridSpacing:.03,gridProfit:.04,gridStop:.04,dipThreshold:.03,dipProfit:.05,dipStop:.03,live:false});
const ids=['crypto-grid','crypto-dip'];
const up=n=>Math.ceil((n-1e-10)*100)/100;
const down=n=>Math.floor((n+1e-10)*100)/100;
export function buyQuote(q) {
 if(!q||![q.ask,q.bid,q.at,q.minimumNotional,q.quantityStep].every(x=>Number.isFinite(x)&&x>0)||q.ask<=q.bid) throw Error('Invalid crypto snapshot');
 const notional=Math.max(PAPER.notional,q.minimumNotional);
 const quantity=Math.ceil(notional/q.ask/q.quantityStep-1e-10)*q.quantityStep;
 const fill=q.ask*(1+PAPER.slippageRate),gross=quantity*fill,fee=up(gross*PAPER.feeRate),cost=up(gross+fee);
 if(cost>PAPER.maxCost) return null;
 return {quantity,entryPrice:fill,fee,cost};
}
export function sellQuote(q,t) {
 const exitPrice=q.bid*(1-PAPER.slippageRate),gross=t.quantity*exitPrice,fee=up(gross*PAPER.feeRate),proceeds=down(gross-fee);
 return {exitPrice,fee,proceeds,pnl:Math.round((proceeds-t.cost)*100)/100};
}
export class CryptoStore {
 constructor(db){this.db=db;}
 stmt(sql,...args){return this.db.prepare(sql).bind(...args);}
 async init(){
  for(const sql of [
   `CREATE TABLE IF NOT EXISTS crypto_paper_trades (id TEXT PRIMARY KEY,strategy TEXT NOT NULL,rung INTEGER NOT NULL,opened REAL NOT NULL,quantity REAL NOT NULL,cost REAL NOT NULL,buy_fee REAL NOT NULL,entry_price REAL NOT NULL,version TEXT NOT NULL,evidence TEXT NOT NULL,closed REAL,exit_price REAL,proceeds REAL,sell_fee REAL,pnl REAL,closed_day TEXT,exit_reason TEXT)`,
   `CREATE UNIQUE INDEX IF NOT EXISTS crypto_open_rung ON crypto_paper_trades(strategy,rung) WHERE closed IS NULL`,
   `CREATE TABLE IF NOT EXISTS crypto_paper_state (id INTEGER PRIMARY KEY CHECK(id=1),at REAL NOT NULL,data TEXT NOT NULL)`,
   `CREATE TABLE IF NOT EXISTS crypto_paper_lock (id INTEGER PRIMARY KEY CHECK(id=1),owner TEXT NOT NULL,expires REAL NOT NULL)`
  ]) await this.db.prepare(sql).run();
 }
 async lock(owner,now){return (await this.stmt(`INSERT INTO crypto_paper_lock(id,owner,expires) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET owner=excluded.owner,expires=excluded.expires WHERE crypto_paper_lock.expires<?`,owner,now+45,now).run()).meta.changes===1;}
 async unlock(owner){await this.stmt('DELETE FROM crypto_paper_lock WHERE owner=?',owner).run();}
 async latest(){const r=await this.db.prepare('SELECT data FROM crypto_paper_state WHERE id=1').first();return r?JSON.parse(r.data):null;}
 async trades(){return (await this.db.prepare('SELECT * FROM crypto_paper_trades ORDER BY opened DESC LIMIT 50').all()).results;}
 async open(){return (await this.db.prepare('SELECT * FROM crypto_paper_trades WHERE closed IS NULL ORDER BY opened').all()).results;}
 async stats(now,q){
  const result={};
  for(const id of ids){
   const r=await this.stmt(`SELECT COUNT(*) AS total,COALESCE(SUM(CASE WHEN closed IS NOT NULL THEN 1 ELSE 0 END),0) settled,COALESCE(SUM(pnl),0) realized,COALESCE(SUM(CASE WHEN closed IS NULL THEN cost ELSE 0 END),0) openCost,COALESCE(SUM(CASE WHEN closed_day=? THEN pnl ELSE 0 END),0) dayPnl,MAX(closed) lastClosed FROM crypto_paper_trades WHERE strategy=?`,localDay(now),id).first();
   result[id]={...r,cash:PAPER.bankroll+r.realized-r.openCost,bankroll:PAPER.bankroll,unrealized:null};
  }
  if(q){const open=await this.open();for(const id of ids)result[id].unrealized=open.filter(t=>t.strategy===id).reduce((s,t)=>s+sellQuote(q,t).pnl,0);}
  return result;
 }
 async enter(id,rung,quote,q,now,owner){
  const tradeId=`${id}:${rung}:${Math.floor(now/60)}`;
  return (await this.stmt(`INSERT OR IGNORE INTO crypto_paper_trades(id,strategy,rung,opened,quantity,cost,buy_fee,entry_price,version,evidence) SELECT ?,?,?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM crypto_paper_lock WHERE owner=? AND expires>?)`,tradeId,id,rung,now,quote.quantity,quote.cost,quote.fee,quote.entryPrice,PAPER.version,JSON.stringify({bid:q.bid,ask:q.ask,quoteAt:q.at,minimumNotional:q.minimumNotional,step:q.quantityStep,feeRate:PAPER.feeRate,slippageRate:PAPER.slippageRate,config:PAPER,assumption:'Simulated bid/ask fills, 0.6% assumed fee each way, 0.1% slippage each way, cents rounded against the trader. Not broker-confirmed fills.'}),owner,now).run()).meta.changes===1;
 }
 async exit(t,quote,reason,now,owner){return (await this.stmt(`UPDATE crypto_paper_trades SET closed=?,exit_price=?,proceeds=?,sell_fee=?,pnl=?,closed_day=?,exit_reason=? WHERE id=? AND closed IS NULL AND EXISTS(SELECT 1 FROM crypto_paper_lock WHERE owner=? AND expires>?)`,now,quote.exitPrice,quote.proceeds,quote.fee,quote.pnl,localDay(now),reason,t.id,owner,now).run()).meta.changes===1;}
 async save(data,owner){await this.stmt(`INSERT INTO crypto_paper_state(id,at,data) SELECT 1,?,? WHERE EXISTS(SELECT 1 FROM crypto_paper_lock WHERE owner=? AND expires>?) ON CONFLICT(id) DO UPDATE SET at=excluded.at,data=excluded.data WHERE excluded.at>crypto_paper_state.at`,data.at,JSON.stringify(data),owner,data.at).run();}
}
export async function runCrypto(db,q,now) {
 const store=new CryptoStore(db);await store.init();
 const owner=crypto.randomUUID();if(!await store.lock(owner,now))return {skipped:true};
 try{
  const previous=await store.latest();if(previous&&Math.floor(previous.at/60)>=Math.floor(now/60))return previous;
  let anchor=previous?.anchor||q?.ask||null;
  const messages={},blockedExits=new Set();let stats;
  const valid=q&&Number.isFinite(q.at)&&q.at<=now+1&&now-q.at<=10;
  if(!valid){messages['crypto-grid']=messages['crypto-dip']='No fresh valid crypto data; no paper orders';}
  else{
   const quote=buyQuote(q);
   for(const t of await store.open()){
    const sell=sellQuote(q,t),target=t.strategy==='crypto-grid'?PAPER.gridProfit:PAPER.dipProfit,stop=t.strategy==='crypto-grid'?PAPER.gridStop:PAPER.dipStop;
    if(sell.proceeds>=t.cost*(1+target)||q.bid<=t.entry_price*(1-stop)){
     if(t.quantity*q.bid<q.minimumNotional){messages[t.strategy]='Exit blocked by venue minimum; exposure remains open';blockedExits.add(t.strategy);continue;}
     const reason=sell.pnl>0?'Profit target after costs':'Loss exit after costs';
     if(await store.exit(t,sell,reason,now,owner))messages[t.strategy]=`${reason}: $${sell.pnl.toFixed(2)}`;
    }
   }
   for(const id of ids){
    if(blockedExits.has(id))continue;
    stats=await store.stats(now,q);const open=await store.open(),own=open.filter(t=>t.strategy===id);
    if(!quote){messages[id]='Minimum order plus modeled costs exceeds $2.04; skipped';continue;}
    if(stats[id].lastClosed&&now-stats[id].lastClosed<PAPER.cooldown){messages[id]??='Cooling down for one hour after an exit';continue;}
    const eligible=id==='crypto-dip'?q.ask<=q.average*(1-PAPER.dipThreshold)&&!own.length:true;
    const rung=id==='crypto-grid'?[0,1,2].find(r=>!own.some(t=>t.rung===r)&&q.ask<=anchor*(1-PAPER.gridSpacing*r)):0;
    if(!eligible||rung===undefined){messages[id]??=own.length?'Holding practice position; checking exits':'Waiting for the entry price';continue;}
    const exposure=Object.values(stats).reduce((s,a)=>s+a.openCost,0),dayPnl=Object.values(stats).reduce((s,a)=>s+a.dayPnl,0);
    if(exposure+quote.cost>PAPER.cryptoExposure+1e-9||dayPnl-exposure-quote.cost < -PAPER.dailyLoss-1e-9||stats[id].cash<quote.cost){messages[id]??='Crypto practice risk limit reached';continue;}
    if(await store.enter(id,rung,quote,q,now,owner))messages[id]=`Practice BUY: $${quote.cost.toFixed(2)} including modeled costs${id==='crypto-grid'?' at grid level '+rung:''}`;
   }
  }
  stats=await store.stats(now,valid?q:null);
  const state={at:now,version:PAPER.version,mode:'PAPER',liveEnabled:false,anchor,stats,messages,config:PAPER,trades:await store.trades()};await store.save(state,owner);return state;
 }finally{await store.unlock(owner);}
}
