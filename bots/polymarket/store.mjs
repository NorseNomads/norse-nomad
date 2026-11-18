import {RULES} from "./engine.mjs";

const dayFormat=new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"});
const hourFormat=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",hourCycle:"h23"});
export function localDay(now) {
  const parts=dayFormat.formatToParts(new Date(now*1000));
  const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  return `${p.year}-${p.month}-${p.day}`;
}
export function localHour(now) {
  return Number(hourFormat.format(new Date(now*1000)));
}

const schema=[
  `CREATE TABLE IF NOT EXISTS trades (slug TEXT PRIMARY KEY, entered REAL NOT NULL, end REAL NOT NULL, entry_day TEXT NOT NULL, side TEXT NOT NULL CHECK(side IN ('Up','Down')), shares REAL NOT NULL, cost REAL NOT NULL, fees REAL NOT NULL, effective REAL NOT NULL, probability REAL NOT NULL, edge REAL NOT NULL, model TEXT NOT NULL, evidence TEXT NOT NULL, settled REAL, payout REAL, pnl REAL, settled_day TEXT)`,
  `CREATE INDEX IF NOT EXISTS trade_pending ON trades(settled,end)`,
  `CREATE TABLE IF NOT EXISTS runs (minute INTEGER PRIMARY KEY, at REAL NOT NULL, healthy INTEGER NOT NULL, message TEXT NOT NULL, detail TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS status (id INTEGER PRIMARY KEY CHECK(id=1), data TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS leases (name TEXT PRIMARY KEY, owner TEXT NOT NULL, expires REAL NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS reviews (day TEXT PRIMARY KEY, at REAL NOT NULL, report TEXT NOT NULL)`
];

export class Store {
  constructor(db) { if(!db) throw Error("Paper database is not connected");this.db=db; }
  statement(sql,...args) { return this.db.prepare(sql).bind(...args); }
  async init() { await this.db.batch(schema.map(sql=>this.db.prepare(sql))); }
  async acquire(owner, now) {
    const r=await this.statement(`INSERT INTO leases(name,owner,expires) VALUES('cron',?,?) ON CONFLICT(name) DO UPDATE SET owner=excluded.owner,expires=excluded.expires WHERE leases.expires < ?`,owner,now+55,now).run();
    return r.meta.changes===1;
  }
  async release(owner) { await this.statement("DELETE FROM leases WHERE name='cron' AND owner=?",owner).run(); }
  async has(slug) { return !!await this.statement("SELECT slug FROM trades WHERE slug=?",slug).first(); }
  async pending() { return (await this.statement("SELECT * FROM trades WHERE settled IS NULL ORDER BY end LIMIT 3").all()).results; }
  async stats(now) {
    const day=localDay(now);
    const r=await this.statement(`SELECT COUNT(*) AS total, COALESCE(SUM(CASE WHEN settled IS NOT NULL THEN 1 ELSE 0 END),0) AS settledCount,
      COALESCE(SUM(CASE WHEN settled IS NOT NULL THEN pnl ELSE 0 END),0) AS realized,
      COALESCE(SUM(CASE WHEN settled IS NULL THEN cost ELSE 0 END),0) AS openCost,
      COALESCE(SUM(CASE WHEN settled IS NULL THEN 1 ELSE 0 END),0) AS openCount,
      COALESCE(SUM(CASE WHEN entry_day=? THEN cost ELSE 0 END),0) AS daySpend,
      COALESCE(SUM(CASE WHEN settled_day=? THEN pnl ELSE 0 END),0) AS dayPnl,
      COALESCE(SUM(CASE WHEN pnl>0 THEN 1 ELSE 0 END),0) AS wins,
      COALESCE(SUM(CASE WHEN settled>=? THEN pnl ELSE 0 END),0) AS weekPnl,
      COALESCE(SUM(CASE WHEN settled>=? THEN 1 ELSE 0 END),0) AS weekCount,
      MIN(entered) AS firstTrade FROM trades`,day,day,now-7*86400,now-7*86400).first();
    return {...r,day,bankroll:RULES.bankroll,cash:RULES.bankroll+r.realized-r.openCost,equityBeforeOpenMarking:RULES.bankroll+r.realized,
      worstCaseEquity:RULES.bankroll+r.realized-r.openCost};
  }
  async enter(m,q,model,evidence,now,owner) {
    const result=await this.statement(`INSERT OR IGNORE INTO trades(slug,entered,end,entry_day,side,shares,cost,fees,effective,probability,edge,model,evidence)
      SELECT ?,?,?,?,?,?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM leases WHERE name='cron' AND owner=? AND expires>?)`,
      m.slug,now,m.end,localDay(now),q.side,q.shares,q.cost,q.fees,q.effective,q.probability,q.edge,JSON.stringify(model),JSON.stringify(evidence),owner,now).run();
    return result.meta.changes===1;
  }
  async settle(t,upPayout,now) {
    const payout=t.side==="Up"?upPayout:1-upPayout;
    const pnl=t.shares*payout-t.cost;
    await this.statement("UPDATE trades SET settled=?,payout=?,pnl=?,settled_day=? WHERE slug=? AND settled IS NULL",now,payout,pnl,localDay(now),t.slug).run();
  }
  async record(data) {
    await this.db.batch([
      this.statement("INSERT INTO status(id,data) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data",JSON.stringify(data)),
      this.statement("INSERT OR REPLACE INTO runs(minute,at,healthy,message,detail) VALUES(?,?,?,?,?)",Math.floor(data.at/60),data.at,data.healthy?1:0,data.message,JSON.stringify(data))
    ]);
  }
  async latest() {
    const r=await this.statement("SELECT data FROM status WHERE id=1").first();
    return r?JSON.parse(r.data):null;
  }
  async trades(limit=50) {
    const rows=(await this.statement("SELECT * FROM trades ORDER BY entered DESC LIMIT ?",Math.min(100,limit)).all()).results;
    return rows.map(r=>({...r,model:JSON.parse(r.model),evidence:JSON.parse(r.evidence)}));
  }
  async runs() { return (await this.statement("SELECT at,healthy,message FROM runs ORDER BY minute DESC LIMIT 20").all()).results; }
  async review(now) {
    const day=localDay(now);
    if(localHour(now)<8 || await this.statement("SELECT day FROM reviews WHERE day=?",day).first()) return;
    const stats=await this.stats(now);
    const history=(await this.statement("SELECT pnl FROM trades WHERE settled IS NOT NULL ORDER BY settled,slug").all()).results;
    let equity=RULES.bankroll,peak=equity,maxDrawdown=0;
    for(const row of history) {equity+=row.pnl;peak=Math.max(peak,equity);maxDrawdown=Math.max(maxDrawdown,peak-equity);}
    const report={at:now,day,stats,maxRealizedDrawdown:maxDrawdown,
      verdict:"PAPER ONLY — no live promotion implemented",weekHasElapsed:stats.firstTrade!==null&&now-stats.firstTrade>=7*86400,
      notes:["Simulated fills are not proof of executable profits.","Model probabilities are uncalibrated; overlapping observations are not independent.","Open paper positions can still lose their entire reserved cost."]};
    await this.db.batch([
      this.statement("INSERT OR IGNORE INTO reviews(day,at,report) VALUES(?,?,?)",day,now,JSON.stringify(report)),
      this.statement("DELETE FROM runs WHERE minute < ?",Math.floor((now-14*86400)/60))
    ]);
  }
  async lastReview() {
    const r=await this.statement("SELECT report FROM reviews ORDER BY day DESC LIMIT 1").first();
    return r?JSON.parse(r.report):null;
  }
}
