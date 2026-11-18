// Strategy Lab draft. These functions propose paper signals; they never send orders.
export const STRATEGIES = Object.freeze([
  {id:"etf-dip",name:"ETF dip buyer",requestedOption:1,assetClass:"equity",state:"needs-market-data",data:"Authenticated broker quotes and completed bars",rules:{dip:.02,takeProfit:.03,stopLoss:.02}},
  {id:"crypto-grid",name:"Crypto grid",requestedOption:2,assetClass:"crypto",state:"engine-tested-not-connected",data:"Fresh executable bid/ask, lot minimums and fee tier",rules:{spacing:.03,takeProfit:.04,stopLoss:.04}},
  {id:"crypto-dip",name:"Crypto dip buyer",requestedOption:7,assetClass:"crypto",state:"engine-tested-not-connected",data:"Fresh bid/ask, completed bars, lot minimums and fee tier",rules:{dip:.03,takeProfit:.05,stopLoss:.03}},
  {id:"news",name:"Official-news watcher",requestedOption:8,assetClass:"event",state:"monitor-design-only",data:"Timestamped official releases and a tested event-specific model",rules:{tradingEnabled:false}},
  {id:"prediction",name:"Prediction-market value",requestedOption:9,assetClass:"event",state:"existing-separate-paper-bot",data:"Existing Polymarket US BRTI reader and ledger",rules:{endpoint:"/api/status",unitDollars:1}}
]);
export const CONTROL = Object.freeze({mode:"PAPER",unitDollars:1,maxPaperCostPerEntry:1,maxOpenCost:5,maxCorrelatedCryptoCost:3,dailyLoss:3,paused:false});
const finite=n=>typeof n==="number"&&Number.isFinite(n);

export function validate(snapshot,now) {
  if(!snapshot||!finite(now)||!finite(snapshot.at)||snapshot.at>now+1||now-snapshot.at>10) return "Quote missing or stale";
  if(!finite(snapshot.bid)||!finite(snapshot.ask)||snapshot.bid<=0||snapshot.ask<=snapshot.bid) return "Invalid bid/ask";
  if(!finite(snapshot.feeRate)||snapshot.feeRate<0||snapshot.feeRate>.1) return "Verified fee rate required";
  if(!finite(snapshot.slippageRate)||snapshot.slippageRate<0||snapshot.slippageRate>.05) return "Verified slippage assumption required";
  if(!finite(snapshot.minimumNotional)||snapshot.minimumNotional<=0||!finite(snapshot.quantityStep)||snapshot.quantityStep<=0) return "Exchange order minimums required";
  return null;
}
export function entryQuote(snapshot) {
  const perUnit=snapshot.ask*(1+snapshot.feeRate+snapshot.slippageRate);
  const quantity=Math.floor((CONTROL.unitDollars-.01)/perUnit/snapshot.quantityStep+1e-10)*snapshot.quantityStep;
  const notional=quantity*snapshot.ask;
  if(notional+1e-9<snapshot.minimumNotional) return null;
  const fee=Math.ceil((notional*snapshot.feeRate-1e-10)*100)/100;
  const cost=Math.ceil((notional*(1+snapshot.slippageRate)+fee-1e-10)*100)/100;
  if(!finite(cost)||cost>CONTROL.maxPaperCostPerEntry) return null;
  return {quantity,notional,fee,cost,entryPrice:snapshot.ask};
}
export function portfolioGate(account,snapshot,quote) {
  if(CONTROL.paused) return "Paper lab paused";
  for(const key of ["cash","openCost","correlatedCryptoCost","dayPnl"]) if(!finite(account?.[key])) return "Complete paper-account state required";
  if(account.cash<quote.cost) return "Not enough pretend cash";
  if(account.openCost+quote.cost>CONTROL.maxOpenCost) return "Combined exposure cap reached";
  if(snapshot.assetClass==="crypto"&&account.correlatedCryptoCost+quote.cost>CONTROL.maxCorrelatedCryptoCost) return "Shared crypto exposure cap reached";
  if(account.dayPnl-account.openCost-quote.cost < -CONTROL.dailyLoss) return "Daily loss budget reserved";
  return null;
}
export function signal(strategyId,snapshot,account,now) {
  const strategy=STRATEGIES.find(s=>s.id===strategyId);
  if(!strategy) return {action:"SKIP",reason:"Unknown strategy"};
  if(strategyId==="news") return {action:"MONITOR",reason:"No validated event-specific trading model connected"};
  if(strategyId==="prediction") return {action:"DELEGATE",reason:"Existing Polymarket paper engine retains its original ledger"};
  const invalid=validate(snapshot,now);
  if(invalid) return {action:"SKIP",reason:invalid};
  if(snapshot.assetClass!==strategy.assetClass) return {action:"SKIP",reason:"Wrong asset class"};
  if(strategy.assetClass==="equity"&&snapshot.sessionOpen!==true) return {action:"SKIP",reason:"Verified tradable market session required"};
  if(account.position) {
    if(!finite(account.position.entryPrice)||account.position.entryPrice<=0) return {action:"SKIP",reason:"Invalid saved position"};
    const move=snapshot.bid/account.position.entryPrice-1;
    if(move>=strategy.rules.takeProfit||move<=-strategy.rules.stopLoss) return {action:"PAPER_EXIT",reason:move>0?"Recovery target reached":"Loss exit triggered",exitPrice:snapshot.bid};
    return {action:"HOLD",reason:"No exit trigger"};
  }
  // Every strategy has its own ledger. No averaging down or doubling after a loss.
  const quote=entryQuote(snapshot);
  if(!quote) return {action:"SKIP",reason:"One-dollar order cannot meet this venue's minimums or cost cap"};
  const blocked=portfolioGate(account,snapshot,quote);
  if(blocked) return {action:"SKIP",reason:blocked};
  if(strategyId==="crypto-grid") {
    if(!finite(account.anchor)||account.anchor<=0) return {action:"SKIP",reason:"Grid anchor not initialized"};
    if(snapshot.ask>account.anchor*(1-strategy.rules.spacing)) return {action:"WAIT",reason:"No grid entry level crossed"};
  } else {
    const bars=snapshot.completedBars;
    if(!Array.isArray(bars)||bars.length<30||bars.some(b=>!finite(b.close)||b.close<=0||!finite(b.end)||b.end>now)) return {action:"SKIP",reason:"Thirty completed, valid bars required"};
    if(bars.some((b,i)=>i&&b.end<=bars[i-1].end)) return {action:"SKIP",reason:"Bars must be ordered without duplicates"};
    if(!finite(snapshot.barIntervalSeconds)||snapshot.barIntervalSeconds<60||now-bars.at(-1).end>snapshot.barIntervalSeconds*2) return {action:"SKIP",reason:"Completed bar history is stale"};
    if(bars.some((b,i)=>i&&Math.abs(b.end-bars[i-1].end-snapshot.barIntervalSeconds)>1)) return {action:"SKIP",reason:"Gap in completed bar history"};
    const average=bars.slice(-30).reduce((s,b)=>s+b.close,0)/30;
    if(snapshot.ask>average*(1-strategy.rules.dip)) return {action:"WAIT",reason:"No qualifying dip"};
  }
  // A take-profit threshold is an experiment, not an estimate of expected return.
  return {action:"PAPER_ENTRY",strategyId,symbol:snapshot.symbol,quote,reason:"Draft signal qualifies; execution adapter still required"};
}
