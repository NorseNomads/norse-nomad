import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {EQUITY,EquityStore,initial,alpacaReader,marketSnapshot,newsSignal,processMarkets,runEquity} from './equity.mjs';
const base=Date.parse('2026-11-18T19:30:20Z')/1000;
const envkeys={ALPACA_PAPER_KEY:'fake-private-key',ALPACA_PAPER_SECRET:'fake-private-secret'};
function database(){const db=new DatabaseSync(':memory:');return {db,prepare(sql){let a=[];const s={bind(...x){a=x;return s},async first(){return db.prepare(sql).get(...a)||null},async all(){return {results:db.prepare(sql).all(...a)}},async run(){return {meta:{changes:Number(db.prepare(sql).run(...a).changes)}}}};return s},async batch(stmts){db.exec('BEGIN');try{const r=[];for(const s of stmts)r.push(await s.run());db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}};}
const snap=(now=base,price=100,average=100)=>({symbol:'SPY',bid:price-.01,ask:price,at:now,average,bars:Array.from({length:90},(_,i)=>({end:Math.floor(now/60)*60-(89-i)*60,close:average}))});
const quotes=now=>({quotes:Object.fromEntries(['SPY','QQQ'].map(symbol=>[symbol,{bp:99.99,ap:100,t:new Date(now*1000).toISOString()}]))});
const bars=now=>({bars:Object.fromEntries(['SPY','QQQ'].map(symbol=>[symbol,Array.from({length:90},(_,i)=>({t:new Date((Math.floor(now/60)*60-(90-i)*60)*1000).toISOString(),c:105}))]))});
const article={title:'Federal Reserve issues FOMC statement',link:'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261118a.htm',published:base-600};
test('adapter only reads approved paper/data paths and never leaks credentials into errors',async()=>{
 let options,url;const read=alpacaReader(envkeys,async(u,o)=>{url=u;options=o;return Response.json({status:'ACTIVE'})});await read('/v2/account');assert.equal(options.method,'GET');assert.ok(url.startsWith('https://paper-api.alpaca.markets/'));assert.equal(options.redirect,'manual');
 await assert.rejects(read('https://api.alpaca.markets/v2/account'),/Only paper/);await assert.rejects(read('/v2/orders'),/Only paper/);
 const denied=alpacaReader(envkeys,async()=>Response.json({secret:'fake-private-secret'},{status:401}));await assert.rejects(denied('/v2/account'),e=>/authentication/.test(e.message)&&!e.message.includes('fake-private-secret'));
});
test('saved secrets authenticate on a closed market and verifies data access without creating trades',async()=>{
 const DB=database(),paths=[];const r=await runEquity({...envkeys,DB},null,{now:()=>base,read:async p=>{paths.push(p);if(p.startsWith('/v2/assets/'))return {symbol:p.split('/').at(-1),status:'active',tradable:true,fractionable:true};if(p.includes('quotes'))return quotes(base);return p==='/v2/account'?{status:'ACTIVE'}:{is_open:false,timestamp:new Date(base*1000).toISOString(),next_open:'2026-11-19T14:30:00Z'}}});
 assert.equal(r.connected,true);assert.equal(r.marketOpen,false);assert.equal(r.accounts['etf-dip'].cash,100);assert.equal(r.trades.length,0);assert.equal(paths.length,5);assert.equal(r.dataAccessVerified,true);assert.ok(!JSON.stringify(r).includes('fake-private'));assert.ok(await new EquityStore(DB).latest());
});
test('missing credentials and failed authentication are saved as actionable states',async()=>{
 const DB=database();let r=await runEquity({DB},null,{now:()=>base});assert.equal(r.keySaved,false);assert.match(r.error,/Save both/);
 r=await runEquity({...envkeys,DB},null,{now:()=>base+60,read:async()=>{throw Error('Authentication failed')}});assert.equal(r.connected,false);assert.equal(r.trades.length,0);assert.match(r.error,/Authentication/);
});
test('quotes must be fresh; incomplete bars block entries but not position exits',()=>{
 assert.equal(marketSnapshot(quotes(base),bars(base),'SPY',base).average,105);
 assert.throws(()=>marketSnapshot(quotes(base),bars(base),'SPY',base+40),/stale/);
 assert.throws(()=>marketSnapshot(quotes(base),{bars:{}},'SPY',base),/30 continuous/);
 const q=marketSnapshot(quotes(base),{bars:{}},'SPY',base,true);assert.equal(q.average,null);
 const state=initial(base-10000);processMarkets(state,{'etf-dip':snap(base,97,100)},null,base);assert.equal(state.accounts['etf-dip'].total,1);
 processMarkets(state,{'etf-dip':{...q,bid:90,ask:90.01}},null,base+60);assert.equal(state.accounts['etf-dip'].settled,1);assert.ok(state.accounts['etf-dip'].realized<0);
});
test('ETF fills, profit/loss accounting, cooldown and the shared daily loss reserve persist accurately',()=>{
 const s=initial(base-5000);let events=processMarkets(s,{'etf-dip':snap(base,97)},null,base);assert.equal(s.accounts['etf-dip'].total,1);assert.equal(s.accounts['etf-dip'].cash,98.99);assert.match(events[0].id,/:buy$/);
 events=processMarkets(s,{'etf-dip':snap(base+60,110)},null,base+60);assert.equal(s.accounts['etf-dip'].settled,1);assert.ok(s.accounts['etf-dip'].realized>0);assert.match(events[0].id,/:close$/);
 processMarkets(s,{'etf-dip':snap(base+120,97)},null,base+120);assert.equal(s.accounts['etf-dip'].total,1);
 s.accounts['etf-dip'].dayPnl=-2;processMarkets(s,{'etf-dip':snap(base+4000,97)},null,base+4000);assert.equal(s.accounts['etf-dip'].total,1);assert.match(s.messages['etf-dip'],/risk limit/);
});
test('news hypothesis excludes old/future/unconfirmed releases and consumes a qualifying announcement once',()=>{
 const s=initial(base-3600),q={...snap(base,101,100),symbol:'QQQ'};q.bars=q.bars.map(b=>({...b,close:b.end>article.published?101:100}));const news={checkedAt:base,articles:[article]};
 assert.equal(newsSignal(news,q,s,base).link,article.link);assert.equal(newsSignal(news,{...q,bid:100.1},s,base),null);
 assert.equal(newsSignal({...news,articles:[{...article,published:base-7200}]},q,s,base),null);assert.equal(newsSignal({...news,articles:[{...article,published:base+1}]},q,s,base),null);
 processMarkets(s,{news:q},news,base);assert.equal(s.accounts.news.total,1);assert.ok(s.newsUsed.includes(article.link));assert.equal(newsSignal(news,q,s,base),null);
 processMarkets(s,{news:{...q,at:base+3600}},news,base+3600);assert.equal(s.accounts.news.settled,1);assert.match(s.trades[0].reason,/holding limit/);
});
test('scheduled IEX cycle saves one fill across restarts and archives both buy and close events',async()=>{
 const DB=database();let t=base,price=97;const read=async p=>{
  if(p==='/v2/account')return {status:'ACTIVE'};
  if(p==='/v2/clock')return {timestamp:new Date(t*1000).toISOString(),is_open:true,next_open:'2026-11-19T14:30:00Z'};
  if(p.startsWith('/v2/assets/'))return {symbol:p.split('/').at(-1),status:'active',tradable:true,fractionable:true};
  if(p.includes('quotes')){const qs=quotes(t);for(const q of Object.values(qs.quotes)){q.ap=price;q.bp=price-.01;}return qs;}
  return bars(t);
 };
 let r=await runEquity({...envkeys,DB},null,{read,now:()=>t});assert.equal(r.accounts['etf-dip'].total,1);await runEquity({...envkeys,DB},null,{read,now:()=>t});assert.equal((await new EquityStore(DB).latest()).accounts['etf-dip'].total,1);
 t+=60;price=110;r=await runEquity({...envkeys,DB},null,{read,now:()=>t});assert.equal(r.accounts['etf-dip'].settled,1);assert.equal(DB.db.prepare('SELECT COUNT(*) n FROM equity_sim_events').get().n,2);
});
test('an expired scan lease cannot commit either a fill event or the display state',async()=>{
 const DB=database(),store=new EquityStore(DB);await store.init();await store.lock('old',base);await assert.rejects(store.save(initial(base+51),'old',[{id:'bad'}]),/expired/);assert.equal(await store.latest(),null);assert.equal(DB.db.prepare('SELECT COUNT(*) n FROM equity_sim_events').get().n,0);
});
