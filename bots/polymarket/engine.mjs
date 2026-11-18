export const RULES = Object.freeze({
  bankroll: 300, stake: 15, maxPrice: 0.70, minEdge: 0.05,
  dailyLoss: 30, dailySpend: 150, openLimit: 30,
  slippage: 0.002, maxAge: 5, minRemaining: 15,
  temperature: 1.25, warmup: 600, live: false
});

export function number(value) {
  if (value === null || value === undefined || value === "") throw Error("Missing numeric value");
  const n = Number(value);
  if (!Number.isFinite(n)) throw Error("Invalid numeric value");
  return n;
}
export function usd(value) {
  if (value?.currency !== "USD") throw Error("Missing USD amount");
  return number(value.value);
}
export const epoch = value => {
  const t = Date.parse(value) / 1000;
  if (!Number.isFinite(t)) throw Error("Invalid timestamp");
  return t;
};
export function parseMarket(raw, now) {
  const t = raw.assetPriceTerms || {};
  const rules = (raw.description || "").toLowerCase();
  if (t.marketType !== "ASSET_PRICE_MARKET_TYPE_UP_DOWN" ||
      t.asset?.assetClass !== "ASSET_CLASS_CRYPTO" || t.asset?.symbol !== "btc" ||
      t.indexSymbol !== "BRTI" || !["cf benchmarks", "60 brti prices", "simple average", "2 decimal places", "greater than or equal"].every(x => rules.includes(x))) {
    throw Error("Settlement rules not verified as BTC BRTI averages");
  }
  const start = epoch(t.windowStart), end = epoch(t.windowEnd);
  if (end - start !== 300 || !(start <= now && now < end - RULES.minRemaining)) throw Error("Outside the five-minute entry window");
  if (raw.status !== "MARKET_STATUS_OPEN" || raw.closed || !raw.active) throw Error("Market is not open");
  const sides = raw.marketSides || [];
  if (sides.length !== 2 || ![true, false].every(v => sides.filter(s => s.long === v && s.tradable).length === 1)) throw Error("Unknown outcome mapping");
  const benchmark = usd(t.priceToBeat), fee = number(raw.feeCoefficient);
  const step = number(raw.minimumTradeQty), tick = number(raw.orderPriceMinTickSize);
  if (!(benchmark > 0 && fee >= 0 && fee <= .5 && step > 0 && step <= 1 && tick > 0 && tick < 1)) throw Error("Invalid market parameters");
  if (Math.abs(1 / step - Math.round(1 / step)) > 1e-7) throw Error("Unsupported quantity step");
  return {slug:raw.slug, start, end, benchmark, fee, step, tick};
}

function cdf(x) {
  const z = Math.abs(x), t = 1 / (1 + .2316419 * z);
  const v = 1 - Math.exp(-z*z/2) / Math.sqrt(2*Math.PI) * t *
    (.319381530 + t*(-.356563782 + t*(1.781477937 + t*(-1.821255978 + t*1.330274429))));
  return x < 0 ? 1-v : v;
}

export function estimate(history, market, now) {
  const series = (history.series || []).filter(s => s.asset?.symbol === "btc" && s.asset?.assetClass === "ASSET_CLASS_CRYPTO");
  if (series.length !== 1 || series[0].currency !== "USD" || series[0].bucket !== "ASSET_PRICE_BUCKET_1S") throw Error("Wrong benchmark feed");
  const candles = series[0].candles.filter(c => number(c.timestamp) < Math.floor(now) && c.timestamp >= now-1800 && c.tickCount > 0);
  const prices = new Map();
  for (const c of candles) {
    if (c.tickCount !== 60 || ![c.open,c.high,c.low].every(p => p === c.close)) throw Error("Benchmark feed representation changed; review needed");
    const p = number(c.close), ts = number(c.timestamp);
    if (!(p > 0) || !Number.isInteger(ts)) throw Error("Invalid benchmark observation");
    prices.set(ts, p);
  }
  const times = [...prices.keys()].sort((a,b) => a-b);
  const last = times.at(-1), first = times[0];
  if (!last || now-last > RULES.maxAge || now-last < 0) throw Error("Benchmark feed stale");
  const opening = prices.get(market.start-1);
  if (opening === undefined || Math.abs(opening-market.benchmark) > .001) throw Error("Benchmark boundary does not match official price to beat");
  if (last-first < RULES.warmup) throw Error("Insufficient benchmark history");
  const values = [];
  for (let t=first;t<=last;t++) {
    if (!prices.has(t)) throw Error("Gap in benchmark history");
    values.push(prices.get(t));
  }
  const horizon = market.end-1-last;
  if (horizon <= 0) throw Error("No forecast horizon remains");
  const damping = 30*(1-Math.exp(-horizon/30));
  const errors=[];
  for(let i=30;i<values.length-horizon;i++) errors.push(values[i+horizon]-(values[i]+(values[i]-values[i-30])/30*damping));
  if(errors.length<60) throw Error("Insufficient horizon-matched observations");
  const rms = a => Math.sqrt(a.reduce((s,e)=>s+e*e,0)/a.length);
  const sd = Math.max(rms(errors),rms(errors.slice(-60)))*RULES.temperature;
  if (!(sd>0)) throw Error("No measurable benchmark volatility");
  const reference=values.at(-1), mean=reference+(reference-values.at(-31))/30*damping;
  const up = Math.max(.02,Math.min(.98,cdf((mean-market.benchmark+.005)/sd)));
  return {Up:up,Down:1-up,model:{name:"brti-damped-momentum-v1",kind:"Uncalibrated model estimate",source:"Polymarket US BRTI 60-second average",reference,sourceTime:last,benchmark:market.benchmark,opening,mean,sd,horizon,observations:errors.length,overlappingErrors:true}};
}

export function sideBooks(raw, market, now) {
  const b=raw.marketData;
  if(b?.marketSlug!==market.slug || b.state!=="MARKET_STATE_OPEN") throw Error("Wrong or halted order book");
  const age=now-epoch(b.transactTime);
  if(age < -1 || age > RULES.maxAge) throw Error("Order book stale");
  function levels(rows, complement=false) {
    return (rows||[]).map(row => {
      const p=usd(row.px), qty=number(row.qty);
      if(!(p>0&&p<1&&qty>=0)) throw Error("Invalid order book depth");
      if(Math.abs(p/market.tick-Math.round(p/market.tick))>1e-6) throw Error("Book price not on market tick");
      return {price:complement?1-p:p,qty};
    }).filter(x=>x.qty>0).sort((a,b)=>a.price-b.price);
  }
  const Up=levels(b.offers), Down=levels(b.bids,true);
  if(Up.length&&Down.length&&Up[0].price<=1-Down[0].price+1e-9) throw Error("Crossed or locked book");
  return {Up,Down,time:b.transactTime};
}
export function quote(levels, probability, market) {
  if(!Number.isFinite(probability)||probability<0||probability>1) throw Error("Invalid probability");
  const theta=Math.max(.095,market.fee), units=Math.round(1/market.step);
  let cumulative=0,best=null;
  for(const {price:p,qty} of levels) {
    if(p>RULES.maxPrice) break;
    cumulative+=qty;
    const per=p+theta*p*(1-p)+RULES.slippage;
    const shares=Math.floor((Math.min(cumulative,(RULES.stake-.01)/per)+1e-10)*units)/units;
    if(shares<market.step) continue;
    const fees=Math.ceil((shares*theta*p*(1-p)-1e-10)*100)/100;
    const cost=Math.ceil((shares*(p+RULES.slippage)+fees-1e-10)*100)/100;
    const effective=cost/shares,edge=probability-effective;
    if(cost>RULES.stake || effective>RULES.maxPrice+1e-10 || edge<RULES.minEdge) continue;
    if(cost<RULES.stake-Math.max(.03,market.step*per+.01)) continue;
    if(!best||shares>best.shares) best={shares,cost,fees,effective,edge,probability,limit:p,theta,slippageReserve:shares*RULES.slippage};
  }
  return best;
}
export function choose(books,forecast,market) {
  return ["Up","Down"].map(side=>({side,...quote(books[side],forecast[side],market)}))
    .filter(x=>x.shares).sort((a,b)=>b.edge-a.edge)[0] || null;
}
export function finalPayout(raw) {
  if(raw.status!=="MARKET_STATUS_RESOLVED") return null;
  const sides=raw.marketSides||[],up=sides.filter(s=>s.long===true),down=sides.filter(s=>s.long===false);
  if(up.length!==1||down.length!==1) throw Error("Unknown final outcome mapping");
  const a=number(up[0].price),b=number(down[0].price);
  if(![0,.5,1].includes(a)||Math.abs(a+b-1)>1e-9) throw Error("Unverified official final payout");
  return a;
}
export function riskReason(stats, candidate) {
  const cost=candidate.cost;
  if(stats.cash+1e-9<cost) return "Paper cash too low";
  if(stats.openCost+cost>RULES.openLimit+1e-9) return "Open paper exposure limit reached";
  if(stats.daySpend+cost>RULES.dailySpend+1e-9) return "Daily paper spending limit reached";
  if(stats.dayPnl-stats.openCost-cost < -RULES.dailyLoss-1e-9) return "Daily loss budget reserved, including open positions";
  return null;
}
