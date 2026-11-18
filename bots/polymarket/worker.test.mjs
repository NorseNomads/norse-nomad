import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {RULES,parseMarket,estimate,sideBooks,quote,finalPayout,riskReason} from './engine.mjs';
import {Store,localDay} from './store.mjs';
import {runPaper,slugAt,publicRead} from './runner.mjs';
import worker from './worker.mjs';
import {dashboard} from './dashboard.mjs';

function database(){
 const db=new DatabaseSync(':memory:');
 return {prepare(sql){let args=[];const s={bind(...a){args=a;return s;},async first(){return db.prepare(sql).get(...args)||null;},async all(){return {results:db.prepare(sql).all(...args)};},async run(){return {meta:{changes:Number(db.prepare(sql).run(...args).changes)}};}};return s;},async batch(stmts){db.exec('BEGIN');try{const r=[];for(const s of stmts)r.push(await s.run());db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}}};
}
const base=Date.parse('2026-11-18T20:00:00Z')/1000;
const price=t=>60000+(t-base)*.12+Math.sin((t-base)/20)*2;
function history(now){const candles=[];for(let t=Math.floor(now)-1500;t<Math.floor(now);t++){const p=price(t).toFixed(4);candles.push({timestamp:t,open:p,high:p,low:p,close:p,tickCount:60});}return {series:[{asset:{assetClass:'ASSET_CLASS_CRYPTO',symbol:'btc'},currency:'USD',bucket:'ASSET_PRICE_BUCKET_1S',candles}]};}
function market(start=base){return {slug:slugAt(start),active:true,closed:false,status:'MARKET_STATUS_OPEN',description:'CF Benchmarks: simple average of 60 BRTI prices rounded to 2 decimal places; greater than or equal pays Up.',feeCoefficient:.095,minimumTradeQty:.01,orderPriceMinTickSize:.01,assetPriceTerms:{marketType:'ASSET_PRICE_MARKET_TYPE_UP_DOWN',asset:{assetClass:'ASSET_CLASS_CRYPTO',symbol:'btc'},indexSymbol:'BRTI',windowStart:new Date(start*1000).toISOString(),windowEnd:new Date((start+300)*1000).toISOString(),priceToBeat:{value:price(start-1).toFixed(4),currency:'USD'}},marketSides:[{long:true,tradable:true},{long:false,tradable:true}]};}
function book(now,slug=slugAt(now)){return {marketData:{marketSlug:slug,state:'MARKET_STATE_OPEN',transactTime:new Date(now*1000).toISOString(),offers:[{px:{value:'.40',currency:'USD'},qty:'200'}],bids:[{px:{value:'.39',currency:'USD'},qty:'200'}]}};}

test('checks official benchmark boundary and rejects gaps, staleness and changed feeds',()=>{
 const now=base+120,m=parseMarket(market(),now),h=history(now),f=estimate(h,m,now);
 assert.ok(f.Up>.5);assert.equal(f.Up+f.Down,1);
 assert.throws(()=>estimate(h,{...m,benchmark:m.benchmark+1},now),/boundary/);
 const gap=structuredClone(h);gap.series[0].candles.splice(30,1);assert.throws(()=>estimate(gap,m,now),/Gap/);
 assert.throws(()=>estimate(h,m,now+10),/stale/);
 const changed=structuredClone(h);changed.series[0].candles[0].tickCount=1;assert.throws(()=>estimate(changed,m,now),/representation/);
 const other=market();other.assetPriceTerms.indexSymbol='Chainlink';assert.throws(()=>parseMarket(other,now),/Settlement/);
});
test('constructs No asks from Yes bids and rejects stale or crossed books',()=>{
 const now=base+120,m=parseMarket(market(),now),b=book(now);
 assert.equal(sideBooks(b,m,now).Down[0].price,.61);assert.throws(()=>sideBooks(b,m,now+6),/stale/);
 b.marketData.bids[0].px.value='.40';assert.throws(()=>sideBooks(b,m,now),/Crossed/);
});
test('requires full visible size and applies fees, slippage, price and edge caps',()=>{
 const m=parseMarket(market(),base+120),q=quote([{price:.4,qty:200}],.8,m);
 assert.ok(q.cost<=RULES.stake&&q.cost>RULES.stake-.05);assert.ok(q.fees>0&&q.effective>.4&&q.edge>=.05);
 assert.equal(quote([{price:.4,qty:.1}],.8,m),null);assert.equal(quote([{price:.7,qty:200}],.98,m),null);
 assert.equal(quote([{price:.4,qty:200}],.42,m),null);assert.throws(()=>quote([{price:.4,qty:200}],NaN,m),/Invalid probability/);
});
test('only settles final complementary contract payouts, including half payout',()=>{
 assert.equal(finalPayout(market()),null);const m={status:'MARKET_STATUS_RESOLVED',marketSides:[{long:true,price:'.5'},{long:false,price:'.5'}]};
 assert.equal(finalPayout(m),.5);m.marketSides[1].price='0';assert.throws(()=>finalPayout(m),/Unverified/);
});
test('risk reserves open losses and respects spend, exposure and cash limits',()=>{
 const good={cash:300,openCost:0,daySpend:0,dayPnl:0};assert.equal(riskReason(good,{cost:15}),null);
 assert.match(riskReason({...good,dayPnl:-16},{cost:15}),/loss/);assert.match(riskReason({...good,daySpend:140},{cost:15}),/spending/);
 assert.match(riskReason({...good,openCost:20},{cost:15}),/exposure/);assert.match(riskReason({...good,cash:10},{cost:15}),/cash/);
 assert.equal(localDay(Date.parse('2026-11-19T03:00:00Z')/1000),'2026-11-18');
});
test('lease, duplicate prevention and settled balances survive store re-creation',async()=>{
 const db=database(),s=new Store(db);await s.init();assert.equal(await s.acquire('one',base),true);assert.equal(await s.acquire('two',base+1),false);
 const m=parseMarket(market(),base+120),q={side:'Up',shares:35,cost:14.99,fees:.8,effective:.4283,probability:.8,edge:.3717};
 assert.equal(await s.enter(m,q,{}, {},base+120,'one'),false);await s.acquire('two',base+120);
 assert.equal(await s.enter(m,q,{}, {},base+120,'two'),true);assert.equal(await s.enter(m,q,{}, {},base+121,'two'),false);
 let stats=await new Store(db).stats(base+121);assert.equal(stats.openCount,1);assert.equal(stats.cash,285.01);
 const [t]=await s.pending();await s.settle(t,1,base+301);await s.settle(t,0,base+302);
 stats=await s.stats(base+302);assert.ok(Math.abs(stats.realized-20.01)<1e-8);assert.equal(stats.cash,320.01);assert.equal(stats.openCount,0);
});
test('scheduled cycle confirms twice, saves one entry and review, and stays paper only',async t=>{
 const db=database();let now=base+120,calls=0;t.mock.method(console,'log',()=>{});
 const read=async path=>{calls++;assert.ok(!path.includes('orders'));if(path.includes('history'))return history(now);if(path.endsWith('/book'))return book(now);return {market:market()};};
 const deps={now:()=>now,wait:async()=>{now+=1.3;},read};const result=await runPaper({DB:db},deps);
 assert.equal(result.healthy,true);assert.ok(result.paperEntry);assert.equal(calls,6);assert.equal((await new Store(db).stats(now)).total,1);
 await runPaper({DB:db},deps);assert.equal((await new Store(db).stats(now)).total,1);
 const res=await worker.fetch(new Request('https://bot.test/api/status'),{DB:db});const data=await res.json();assert.equal(data.liveEnabled,false);assert.ok(data.latest.at);assert.ok(await new Store(db).lastReview());
});
test('data failure saves a skipped cycle without trades',async t=>{
 t.mock.method(console,'log',()=>{});const db=database();const r=await runPaper({DB:db},{now:()=>base+120,read:async()=>{throw Error('Public market API returned HTTP 503');}});
 assert.equal(r.healthy,false);assert.match(r.message,/503/);assert.equal(r.stats.total,0);assert.equal((await new Store(db).runs()).length,1);
});
test('HTTP reads never run the trader; missing storage, unknown routes and remote HTML are safe',async t=>{
 t.mock.method(globalThis,'fetch',()=>{throw Error('Dashboard must not contact exchange');});
 assert.equal((await worker.fetch(new Request('https://bot.test/api/status'),{})).status,503);
 const html=dashboard({now:base,latest:{at:base,healthy:true,message:'<script>alert(1)</script>'}});assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('<script>'));
 const db=database();await new Store(db).init();const r=await worker.fetch(new Request('https://bot.test'),{DB:db});assert.equal(r.status,200);assert.match(await r.text(),/PAPER ONLY/);
 assert.equal((await worker.fetch(new Request('https://bot.test',{method:'POST'}),{DB:db})).status,405);assert.equal((await worker.fetch(new Request('https://bot.test/run'),{DB:db})).status,404);
});
test('API helper allows only unsigned public GETs and rejects orders or foreign hosts',async()=>{
 let checked=false;await publicRead('/v1/asset-prices/history',async(url,o)=>{checked=true;assert.equal(new URL(url).origin,'https://gateway.polymarket.us');assert.equal(o.method,'GET');assert.equal(o.headers.Authorization,undefined);assert.equal(o.credentials,'omit');assert.equal(o.redirect,'manual');return Response.json({series:[]});});
 assert.equal(checked,true);await assert.rejects(publicRead('https://example.test/v1/markets/x'),/Only public/);await assert.rejects(publicRead('/v1/orders'),/Only public/);assert.equal(RULES.live,false);
});

test('audit uses completed Eastern calendar days, counts real coverage and refuses an empty green week',async()=>{
 const {midnight}=await import('./store.mjs');
 assert.equal(midnight('2026-11-18'),Date.parse('2026-11-18T05:00:00Z')/1000);
 assert.equal((midnight('2026-03-09')-midnight('2026-03-08'))/3600,23);
 assert.equal((midnight('2026-11-02')-midnight('2026-11-01'))/3600,25);
 const db=database(),s=new Store(db);await s.init();const r=await s.audit(base+120);
 assert.equal(r.week.daily.length,7);assert.equal(r.week.startDay,'2026-11-11');assert.equal(r.week.endExclusiveDay,'2026-11-18');assert.equal(r.evidenceGatePassed,false);assert.equal(r.liveEnabled,false);
});

test("new entries stay within the one-dollar budget including rounded fees",()=>{const m=parseMarket(market(),base+120),q=quote([{price:.31,qty:200}],.8,m);assert.equal(RULES.stake,1);assert.ok(q&&q.cost<=1&&q.cost>=.97);assert.ok(q.fees>0);});
