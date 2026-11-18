# Strategy Lab: five strategies in one paper app

Prepared for Erin Carney, November 18, 2026. This is an integration draft, not a deployed five-strategy trading system. The existing Polymarket paper bot continues on its production branch.

## Selected strategies and actual readiness

| Original option | Module | Current implementation |
| --- | --- | --- |
| 1 | ETF dip buyer | Pure entry/exit signal rules and validation tested; broker data and execution simulation not connected |
| 2 | Crypto grid | Initial single-rung signal prototype tested; multi-rung inventory, anchors, persistence and exchange adapter still needed |
| 7 | Crypto dip buyer | Pure entry/exit signal rules and validation tested; market-data and execution adapters still needed |
| 8 | News reaction | Monitor-only design. No automatic news-based orders; event-specific model still needed |
| 9 | Prediction-market value | Existing Polymarket US paper engine runs separately; preserve its complete ledger |

The new draft proposes signals only. It does not place orders, hold credentials, execute fills, run a scheduler, or change the existing production configuration. Eight tests verify the proposed controls. The price thresholds are illustrative hypotheses, not optimized settings or demonstrated edges.

## One app, separate strategies

Use one responsive web dashboard, one remote scheduler and a shared data cache. Each strategy has its own ledger and versioned settings. Every execution proposal passes through a shared risk controller before a paper execution adapter. Keep ETF broker quotes, spot-crypto quotes and the Polymarket settlement benchmark separate: they cannot be substituted for one another.

An event or price can be shared across strategies; a simulated position cannot. Store `strategyId`, `configVersion`, quote timestamps, market identifier, quantity, notional, entry and exit costs, fee/slippage assumptions, signal rationale, and official resolution where applicable. Retain all prior Polymarket entries, including the historical $15 trades. Report the new $1 cohort separately so the early larger bets do not make $1 results appear more profitable than they were.

Draft paper controls: $1 total budget per new entry including estimated costs; $5 combined open cost; at most $3 of correlated crypto exposure; $3 daily worst-case loss allowance for the new lab trial. These controls are not active in the production bot. Existing positions should still be allowed to exit when new entries are paused. Never double position sizes to recover losses.

A $1 budget does not guarantee venue eligibility. Require actual order minimums, lot steps and fee tiers. If $1 cannot meet the minimum plus costs, skip rather than fabricate a fill or silently increase size.

## Data connections

- ETF: Alpaca supports fractional and paper trading, but authenticated market data is needed. Its free equities feed has limited coverage (IEX); do not treat it as a full consolidated-market feed. Test broker quotes and actual supported sessions before paper fills.
- Crypto: public Kraken market-data endpoints document candles and quotes. Access to public data does not establish account eligibility, executable size or a particular fee rate. Select the execution venue only after checking these details.
- News: Federal Reserve and SEC feeds are machine-readable primary sources. A headline is evidence to process, not an instruction to buy. Begin by recording publication time, observation time, event type and subsequent market response. Avoid counting syndicated copies as independent confirmation.
- Prediction: retain the current US-specific BRTI settlement checks and official final payouts. Do not replace this with a generic crypto spot quote or international Polymarket assumptions.

## Remaining integration work

1. Add separate persisted strategy wallets, positions, proposed orders, fills and a shared exposure query.
2. Add data adapters, completed-bar/session validation, observed quote depth, exchange minimums and cost estimates.
3. Complete the multi-rung grid ledger, partial-fill/exit simulation, stale-order cancellation and anchor reset behavior.
4. Connect the ETF paper account through a protected credential mechanism, never repository files or chat.
5. Run the news watcher without trades to measure real release-to-price behavior before selecting an event model.
6. Add one dashboard with per-strategy status, realized and unrealized P/L, fees, drawdown, coverage and comparable cohorts. Show blocked/waiting strategies honestly.
7. Run walk-forward paper comparisons without repeatedly selecting the winner on the same sample. Only then consider a real-money proposal separately.

No paid AI subscription is necessary for these rule-based draft engines. Full news understanding may need more compute or a paid API; do not promise a zero-cost AI service or continuous low-latency trading within free-server limits. The current once-per-minute server is suitable for slower tests, not a race against professional trading systems.

## Verification

`node --test lab/strategies.test.mjs`

The tests cover the five selected module IDs, strictly paper proposals, shared exposure and worst-case daily loss checks, quote freshness, minimum trade sizes, bar history, ETF asset-class separation, grid triggers and the news monitor guard. They do not demonstrate profits or actual brokerage fills.

## Official references

- Alpaca fractional trading: https://docs.alpaca.markets/us/docs/fractional-trading
- Alpaca paper limitations: https://docs.alpaca.markets/us/docs/paper-trading
- Alpaca free data coverage: https://docs.alpaca.markets/us/docs/market-data-faq
- Kraken quotes and candles: https://docs.kraken.com/api-reference/market-data/get-ticker-information and https://docs.kraken.com/api-reference/market-data/get-ohlc-data
- SEC APIs: https://www.sec.gov/search-filings/edgar-application-programming-interfaces
- Federal Reserve RSS: https://www.federalreserve.gov/feeds/feeds.htm

## Integrated dashboard, November 18

The Worker home page now displays all five strategies. `/polymarket` retains the original paper ledger and risk dashboard; all original API routes are unchanged. `/api/app` exposes the combined status.

The minute scheduler runs the existing paper engine and an independent public-data watcher. The latter saves only `lab_status`, never paper fills or balances. It shares a BTC-USD quote/candle snapshot between the grid and dip watches, persists the first grid anchor across restarts, validates the 30 completed one-minute candles, and caches the official Federal Reserve RSS for 15 minutes. Feed failures do not stop the existing Polymarket engine.

Coinbase Exchange currently publishes a $1 BTC-USD minimum before fees. The app therefore blocks orders under the requested $1 total cost cap. Account fee rates remain unknown. No crypto fill, wallet return, or fully working multi-level grid is implied. News is monitoring only; ETF requires paper brokerage credentials. Shared lab trading controls are tested draft functions, not yet active across the existing Polymarket ledger. Separate lab wallets will be created when an executable paper adapter is connected.

No weather strategy, IPO module, or Metaculus connection has been added.
