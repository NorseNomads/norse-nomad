import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {PAPER,CryptoStore,runCrypto,buyQuote,sellQuote} from './paper.mjs';
const base=Date.parse('2026-11-18T23:00:10Z')/1000;
function database(){const db=new DatabaseSync(':memory:');return {db,prepare(sql){let args=[];const s={bind(...a){args=a;return s},async first(){return db.prepare(sql).get(...args)||null},async all(){return {results:db.prepare(sql).all(...args)}},async run(){return {meta:{changes:Number(db.prepare(sql).run(...args).changes)}}}};return s}};}
const quote=(at=base,ask=60000,average=60000)=>({at,ask,bid:ask-.01,average,minimumNotional:1,quantityStep:.00000001});
test('paper quotes include both-way fees and slippage; reject oversized venue minimums',()=>{
 const q=buyQuote(quote());assert.ok(q.cost<=PAPER.maxCost&&q.cost>2);assert.ok(q.entryPrice>60000);const sell=sellQuote(quote(),{...q,cost:q.cost});assert.ok(sell.pnl<0);assert.ok(sell.exitPrice<60000);assert.equal(buyQuote({...quote(),minimumNotional:5}),null);
});
test('first scheduled scan seeds one grid position; same minute and process restart cannot duplicate it',async()=>{
 const DB=database();const first=await runCrypto(DB,quote(),base);assert.equal(first.stats['crypto-grid'].total,1);assert.equal(first.stats['crypto-dip'].total,0);assert.equal(first.stats['crypto-grid'].cash,PAPER.bankroll-first.trades[0].cost);
 await runCrypto(DB,quote(base+1),base+1);assert.equal((await new CryptoStore(DB).trades()).length,1);
 const second=await runCrypto(DB,quote(base+60),base+60);assert.equal(second.stats['crypto-grid'].total,1);assert.equal(second.anchor,60000);
});
test('records a profitable close after costs, preserves balance and waits one hour before re-entry',async()=>{
 const DB=database();await runCrypto(DB,quote(),base);const result=await runCrypto(DB,quote(base+60,66000),base+60);const s=result.stats['crypto-grid'];assert.equal(s.settled,1);assert.ok(s.realized>0);assert.equal(s.openCost,0);assert.equal(s.cash,PAPER.bankroll+s.realized);assert.equal(result.trades.length,1);assert.match(result.trades[0].exit_reason,/Profit/);
 await runCrypto(DB,quote(base+120,59000),base+120);assert.equal((await new CryptoStore(DB).trades()).length,1);
});
test('loss exits are recorded; stale data never closes or opens a position',async()=>{
 const DB=database();await runCrypto(DB,quote(),base);let result=await runCrypto(DB,quote(base,55000),base+60);assert.equal(result.stats['crypto-grid'].settled,0);
 result=await runCrypto(DB,quote(base+120,55000),base+120);assert.equal(result.stats['crypto-grid'].settled,1);assert.ok(result.stats['crypto-grid'].realized<0);assert.match(result.trades.find(t=>t.strategy==='crypto-grid').exit_reason,/Loss/);
});
test('dip buyer opens only below its average and the shared risk reserve prevents excess orders',async()=>{
 const DB=database();await runCrypto(DB,quote(),base);let result=await runCrypto(DB,quote(base+60,59000,62000),base+60);assert.equal(result.stats['crypto-dip'].total,1);
 result=await runCrypto(DB,quote(base+120,58199,62000),base+120);const exposure=Object.values(result.stats).reduce((s,a)=>s+a.openCost,0);assert.ok(exposure<=PAPER.cryptoExposure);assert.equal(result.stats['crypto-dip'].total,1);
});
test('three grid rungs persist separately and cannot be bought twice',async()=>{
 const DB=database();await runCrypto(DB,quote(),base);await runCrypto(DB,quote(base+60,58199),base+60);
 // A direct portfolio with rungs 0 and 1 proves the unique index protects each open rung.
 const store=new CryptoStore(DB);const owner='manual';await store.lock(owner,base+1000);
 const q=quote(base+1000,58000),buy=buyQuote(q);assert.equal(await store.enter('crypto-grid',1,buy,q,base+1000,owner),false);await store.unlock(owner);
 const open=await store.open();assert.equal(new Set(open.map(t=>t.strategy+':'+t.rung)).size,open.length);
});
test('lease expiration blocks delayed fills and virtual exits do not violate venue minimums',async()=>{
 const DB=database(),s=new CryptoStore(DB);await s.init();await s.lock('expired',base);assert.equal(await s.enter('crypto-grid',0,buyQuote(quote()),quote(),base+46,'expired'),false);
 await s.unlock('expired');await runCrypto(DB,quote(base+60),base+60);const r=await runCrypto(DB,quote(base+120,10000),base+120);assert.equal(r.stats['crypto-grid'].settled,0);assert.match(r.messages['crypto-grid'],/minimum/);assert.ok(r.stats['crypto-grid'].unrealized<0);
});
test('shared crypto exposure and realized daily losses block further buys across both wallets',async()=>{
 const DB=database(),s=new CryptoStore(DB);await s.init();await s.lock('fixture',base);
 for(const [id,rung,price] of [['crypto-grid',0,60000],['crypto-grid',2,56400],['crypto-dip',0,58100]])await s.enter(id,rung,buyQuote(quote(base,price)),quote(base,price),base,'fixture');
 await s.save({at:base,anchor:60000},'fixture');await s.unlock('fixture');
 let r=await runCrypto(DB,quote(base+60,58100,62000),base+60);assert.equal(r.trades.length,3);assert.match(r.messages['crypto-grid'],/risk limit/);
 DB.db.prepare("UPDATE crypto_paper_trades SET closed=?,pnl=-cost,proceeds=0,closed_day='2026-11-18'").run(base+61);
 r=await runCrypto(DB,quote(base+3700,58100,62000),base+3700);assert.equal(r.trades.length,3);assert.match(r.messages['crypto-grid'],/risk limit/);assert.match(r.messages['crypto-dip'],/risk limit/);
});
