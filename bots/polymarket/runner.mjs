import {RULES,parseMarket,estimate,sideBooks,choose,finalPayout,riskReason} from "./engine.mjs";
import {Store} from "./store.mjs";

export const BUILD="paper-v3.3";
export const clock=()=>Date.now()/1000;
export function slugAt(now) {
  return "cpc-btc-updown-5m-"+new Date(Math.floor(now/300)*300000).toISOString().slice(0,16).replace("T","-").replace(":","")+"z";
}
function safeSlug(slug) { if(!/^[a-z0-9-]{1,160}$/.test(slug)) throw Error("Invalid market slug");return slug; }
export async function publicRead(path,fetcher=fetch) {
  const u=new URL(path,"https://gateway.polymarket.us");
  if(u.origin!=="https://gateway.polymarket.us" || !/^\/v1\/(market\/slug\/|markets\/|asset-prices\/history)/.test(u.pathname)) throw Error("Only public market reads are allowed");
  u.searchParams.set("_",String(Date.now()));
  const response=await fetcher(u.toString(),{method:"GET",headers:{Accept:"application/json"},signal:AbortSignal.timeout(8000),credentials:"omit",redirect:"manual"});
  if(!response.ok) throw Error("Public market API returned HTTP "+response.status);
  return response.json();
}
export async function snapshot(slug,read=publicRead,now=clock(), receivedClock=clock) {
  safeSlug(slug);
  const [raw,history,book]=await Promise.all([
    read("/v1/market/slug/"+slug),
    read("/v1/asset-prices/history?assets=crypto:btc&from="+(Math.floor(now)-1500)+"&to=0&bucket=ASSET_PRICE_BUCKET_1S"),
    read("/v1/markets/"+slug+"/book")
  ]);
  const received=receivedClock();
  const market=parseMarket(raw.market||raw,received);
  const forecast=estimate(history,market,received),books=sideBooks(book,market,received);
  return {market,forecast,books,received,candidate:choose(books,forecast,market)};
}

export async function runPaper(env,dependencies={}) {
  const store=new Store(env.DB),read=dependencies.read||publicRead;
  const now=dependencies.now||clock;
  const wait=dependencies.wait||(ms=>new Promise(resolve=>setTimeout(resolve,ms)));
  await store.init();
  const owner=crypto.randomUUID();
  if(!await store.acquire(owner,now())) return {skipped:true,message:"Another scheduled scan is running"};
  const began=now();let detail={build:BUILD,mode:"PAPER",liveEnabled:false,at:began,healthy:false,message:"Starting scan"};
  try {
    // Official resolved contract payouts only; never settle using an open quote or a guessed BTC move.
    for(const trade of await store.pending()) {
      if(trade.end>=now()) continue;
      const raw=await read("/v1/market/slug/"+safeSlug(trade.slug));
      const market=raw.market||raw;
      if(market.slug!==trade.slug) throw Error("Settlement market mismatch");
      const payout=finalPayout(market);
      if(payout!==null) await store.settle(trade,payout,now());
    }
    const slug=slugAt(now());
    if(await store.has(slug)) {
      detail.healthy=true;detail.message="Paper entry already recorded; waiting for official settlement";
    } else {
      const first=await snapshot(slug,read,now(),now);
      detail={...detail,market:slug,ends:first.market.end,forecast:first.forecast,bookTime:first.books.time,healthy:true};
      if(!first.candidate) detail.message="No side meets the 5-point edge and 70-cent limits after costs";
      else {
        await wait(1200);
        const second=await snapshot(slug,read,now(),now);
        const candidate=second.candidate;
        detail.forecast=second.forecast;detail.bookTime=second.books.time;
        if(!candidate || candidate.side!==first.candidate.side) detail.message="Signal disappeared during the second price check; skipped";
        else {
          const stats=await store.stats(now()),reason=riskReason(stats,candidate);
          if(reason) detail.message=reason;
          else {
            const evidence={first:{at:first.received,bookTime:first.books.time,candidate:first.candidate},second:{at:second.received,bookTime:second.books.time,candidate},fillAssumption:"1.2-second confirmation, full visible depth, worst consumed limit price, upward-rounded fee and cost, 0.2c/share slippage reserve; simulated, not guaranteed executable"};
            const entered=await store.enter(second.market,candidate,second.forecast.model,evidence,now(),owner);
            detail.message=entered?`PAPER ${candidate.side}: $${candidate.cost.toFixed(2)} simulated cost; ${(100*candidate.edge).toFixed(1)}-point estimated edge`:"Duplicate or expired scan; no additional paper entry";
            if(entered) detail.paperEntry=candidate;
          }
        }
      }
    }
  } catch(error) {
    detail.healthy=false;
    detail.message=error?.name==="TimeoutError"||error?.name==="AbortError"?"Public data request timed out; no new entries":String(error.message||"Scan failed").slice(0,240);
  }
  try {
    detail.at=now();detail.durationSeconds=detail.at-began;
    detail.stats=await store.stats(detail.at);
    await store.record(detail);
    await store.review(detail.at);
    console.log(JSON.stringify({build:BUILD,mode:"PAPER",at:detail.at,healthy:detail.healthy,message:detail.message}));
    return detail;
  } finally { await store.release(owner); }
}
