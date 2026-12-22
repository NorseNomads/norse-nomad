import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {cryptoObservation,newsObservation,runLab,LabStore,appState,appDashboard,readPublic} from './app.mjs';
const now=Date.parse('2026-11-18T22:10:30Z')/1000;
const product={id:'BTC-USD',status:'online',min_market_funds:'1',base_increment:'0.00000001'};
const ticker={bid:'60000',ask:'60001',time:new Date(now*1000).toISOString()};
const rows=Array.from({length:31},(_,i)=>[Math.floor(now/60)*60-i*60,59000,61000,60000,60000,1]);
const xml='<rss><channel><item><title><![CDATA[Rates & outlook]]></title><link><![CDATA[https://www.federalreserve.gov/newsevents/test.htm]]></link><pubDate>Wed, 18 Nov 2026 19:00:00 GMT</pubDate></item></channel></rss>';
function database(){const db=new DatabaseSync(':memory:');return {db,async batch(stmts){db.exec('BEGIN');try{const r=[];for(const s of stmts)r.push(await s.run());db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}},prepare(sql){let args=[];const s={bind(...a){args=a;return s;},async first(){return db.prepare(sql).get(...args)||null;},async all(){return {results:db.prepare(sql).all(...args)};},async run(){return {meta:{changes:Number(db.prepare(sql).run(...args).changes)}};}};return s;}};}
test('crypto watcher rejects bad quotes, incomplete history and unavailable products; never declares execution verified',()=>{
 const q=cryptoObservation(product,ticker,rows,now,65000);assert.equal(q.anchor,65000);assert.equal(q.gridSignal,true);assert.equal(q.executionVerified,false);assert.equal(q.budgetFitsBeforeFees,false);assert.match(q.tradingBlock,/before fees/);
 assert.throws(()=>cryptoObservation(product,{...ticker,time:new Date((now-11)*1000).toISOString()},rows,now),/stale/);
 assert.throws(()=>cryptoObservation({...product,cancel_only:true},ticker,rows,now),/available/);
 assert.throws(()=>cryptoObservation(product,ticker,rows.slice(0,15),now),/Thirty/);
 const gap=rows.slice();gap.splice(10,1);assert.throws(()=>cryptoObservation(product,ticker,gap,now),/continuous/);
});
test('official feed parser rejects malicious links, future dates and malformed responses',()=>{
 const n=newsObservation(xml,now);assert.equal(n.articles[0].title,'Rates & outlook');assert.equal(n.tradingEnabled,false);
 assert.throws(()=>newsObservation(xml.replace('https://www.federalreserve.gov/newsevents/test.htm','https://evil.example/'),now),/No valid/);
 assert.throws(()=>newsObservation(xml.replace('2026 19:00','2030 19:00'),now),/No valid/);
 assert.throws(()=>newsObservation('<html>Blocked</html>',now),/Invalid/);
});
test('scheduled watch state persists, caches news and preserves grid anchor across outages and restarts',async()=>{
 const DB=database();let fail=false,newsReads=0,t=now;
 const read=async url=>{if(url.includes('federalreserve')){newsReads++;return xml;}if(fail) throw Error('Offline');if(url.includes('ticker'))return {...ticker,time:new Date(t*1000).toISOString()};if(url.includes('candles'))return rows;return product;};
 await runLab({DB},{read,now:()=>t});const first=await new LabStore(DB).latest();assert.equal(first.crypto.anchor,60001);assert.equal(newsReads,1);
 t+=20;fail=true;await runLab({DB},{read,now:()=>t});const outage=await new LabStore(DB).latest();assert.equal(outage.crypto,null);assert.equal(outage.savedAnchor,60001);assert.equal(newsReads,1);
 t+=20;fail=false;await runLab({DB},{read,now:()=>t});assert.equal((await new LabStore(DB).latest()).crypto.anchor,60001);
 await new LabStore(DB).save({...first,at:now-1});assert.equal((await new LabStore(DB).latest()).at,t);
 assert.equal(DB.db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE type='table'").get().n,7);
});
test('one failed source does not hide the other; stale observations do not show running status',async()=>{
 const DB=database();const r=await runLab({DB},{now:()=>now,read:async url=>{if(url.includes('federalreserve'))return xml;throw Error('No price source');}});
 assert.ok(r.news);assert.equal(r.crypto,null);assert.equal(appState(r,{},now).strategies.find(x=>x.id==='news').state,'NEEDS CONNECTION');
 const state=appState(r,{},now+2000);assert.equal(state.crypto,null);assert.equal(state.strategies.find(x=>x.id==='news').state,'NEEDS CONNECTION');assert.equal(state.strategies.length,5);assert.equal(state.portfolio.sharedTradingEnabled,false);
});
test('dashboard escapes external titles and reports unstarted strategies without invented balances',()=>{
 const n=newsObservation(xml.replace('Rates & outlook','<script>alert(1)</script>'),now);const state=appState({at:now,news:n}, {stats:{realized:-1,total:2},latest:{at:now,healthy:true,message:'waiting'}},now);
 const html=appDashboard(state);assert.ok(!html.includes('<script>'));assert.ok(html.includes('&lt;script&gt;'));assert.match(html,/Not started/);assert.match(html,/\$-1.00/);assert.match(html,/\/polymarket/);
});
test('public adapter refuses order paths and credentials, including redirects',async()=>{
 await assert.rejects(readPublic('https://api.exchange.coinbase.com/orders'),/Unapproved/);
 let opts;await readPublic('https://api.exchange.coinbase.com/products/BTC-USD',async(_,o)=>{opts=o;return Response.json(product);});assert.equal(opts.headers['User-Agent'],'NomadPaperBot/1.0');assert.equal(opts.method,'GET');assert.equal(opts.credentials,'omit');assert.equal(opts.redirect,'manual');
 await assert.rejects(readPublic('https://api.exchange.coinbase.com/products/BTC-USD',async()=>new Response(null,{status:302})),/HTTP 302/);
});
