# Polymarket US paper bot

A standalone, GitHub-managed Cloudflare Worker. This folder does not modify the website's source. Production bot branch: `codex/polymarket-bot`; project root: `bots/polymarket`; existing Worker: `polymarket-paper-bot`.

## What it does

- Wakes once a minute through a Cloudflare cron trigger.
- Finds the current five-minute BTC contract and validates its BRTI settlement rules, opening benchmark, active status and outcome mapping.
- Uses the public US settlement-average history without averaging it a second time. A damped-momentum model estimates the closing average; probabilities are explicitly uncalibrated.
- Checks order-book freshness, depth, tick alignment, fees and a slippage reserve.
- Requires two qualifying snapshots at least 1.2 seconds apart, a full-sized $1 paper entry, at least 5 percentage points of modeled edge, and at most 70 cents per share including modeled costs.
- Saves at most one paper entry per market. Conservatively uses the worst consumed level and rounds fees/cost upward. No partial paper fill is assumed.
- Starts with **$300 of imaginary money**. No deposit is required. Limits: $30 open cost, $150 daily entry cost, $30 daily worst-case loss budget including pending positions.
- Settles only official resolved-market complementary payouts of 0, 0.5 or 1. An unresolved market locks its paper cash until an official result arrives.
- Saves a daily risk review on the first cron after 8 a.m. America/New_York. It never activates real trading.

This is experimental paper trading, not a proven income source. Visible book depth and a second check cannot establish that a real order would fill. Overlapping forecast errors are not independent samples. The strategy must be evaluated on real forward paper results over time. A profitable week alone is insufficient evidence of a durable edge.

## Free hosting and persistence

`wrangler.jsonc` includes one D1 binding named `DB`, with database name `polymarket-paper-ledger`. Wrangler provisions this database on deployment if it does not exist, then inherits/reuses the binding on subsequent deployments. Never change that name or binding to restart a losing record. Schema creation is idempotent inside the scheduled handler.

The build token must have access to create/bind a D1 database. If deployment fails for lack of permission, the previous live reader remains intact; the account owner must adjust the account authorization. Do not enable paid plans or paid add-ons. The expected workload is far below Workers Free and D1 Free quotas, but free hosting is not an uptime guarantee.

Paper trades and reviews are retained. Minute scan logs retain 14 days. A database lease blocks overlapping runs and unique market keys prevent duplicate entries. If storage cannot be written, the bot cannot add a paper entry.

## Dashboard and read-only endpoints

- `/`: responsive dashboard, refreshed every 60 seconds.
- `/api/status`: latest saved scheduled scan, model diagnostics and paper balances.
- `/api/trades`: latest 50 saved paper trades and simulation evidence.
- `/api/review`: latest saved daily review.
- `/api/report`: fresh audit of seven completed Eastern calendar days, saved-scan coverage, realized paper P/L, fees, drawdown, unresolved entries and Brier score. Its evidence gate never enables real betting.

These are public **paper-only** reports. Do not put credentials or actual account information in these reports. HTTP visits do not run the strategy, mutate the database or contact the exchange. POST is refused. The dashboard marks scan data older than three minutes as stale.

No Polymarket API key is needed. The program only sends unsigned GET requests to `gateway.polymarket.us`. There is no live-order path or automatic real-money promotion.

## GitHub deployment connection

The owner connected the existing Worker to this repository through Cloudflare Workers Builds. Settings:

| Setting | Value |
| --- | --- |
| Repository | NorseNomads/norse-nomad |
| Production branch | codex/polymarket-bot |
| Root / Path | bots/polymarket |
| Build command | npm test |
| Deploy command | npm run deploy |
| Preview builds | Prefer off; these never enable real betting |
| Build watch paths, if available | bots/polymarket/** |

Pushes to that branch trigger builds. The bot can operate from this branch without merging the draft PR. A future branch change needs matching integration settings. No Cloudflare password or token should be committed to GitHub.

## Verification

```
npm ci
npm test
npm run check
```

The eleven tests cover reference boundary verification, missing/stale data, order-book complements, fee/depth limits, official settlement, cash/risk accounting, lease expiry, duplicates, a complete scheduled cycle, no-order API restrictions and dashboard HTML escaping. Tests use synthetic feeds and an in-memory SQLite adapter. `npm run check` bundles with Wrangler without deploying. Local `wrangler dev --test-scheduled` also exercises the actual D1 runtime; its `__scheduled` test route is local-only.

After deployment, inspect `/api/status` for a saved recent `latest.at` timestamp. That proves a scheduled run saved data. A working dashboard alone does not prove the cron ran. Confirm at least two timestamps advance over separate minutes. Do not claim a real profit, a full week of results, or a live order based on tests.

Official references:
- https://docs.polymarket.us/fees
- https://docs.polymarket.us/api-reference/introduction
- https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/
- https://developers.cloudflare.com/d1/platform/pricing/
- https://developers.cloudflare.com/workers/configuration/cron-triggers/

Production validation found that the Workers runtime requires redirect mode `manual`; the public API helper now uses that mode and refuses non-success responses. The initial scheduled scan successfully initialized D1 and saved its skipped-run reason. Follow-up scans must verify the compatibility fix and paper results.

New paper entries were reduced to a $1 budget at the owner’s request. Existing $15 paper entries retain their original accounting and settle normally. One entry per independent contract remains the rule; splitting the same outcome into multiple entries does not diversify it.
