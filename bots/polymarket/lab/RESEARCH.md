# Twenty-five additional non-stock bot research candidates

November 18, 2026. These are research directions, not twenty-five proven income sources. Some are specialist versions of prediction or relative-value methods already discussed. Sources below establish data access, mechanisms or program rules; they do not establish that our implementation has an advantage. All require testing net of fees, execution effects, missed data and losses. No novelty search can establish that nobody has tried a proposed combination.

## Public-data event strategies

These need an actually listed, accessible contract or a bot-eligible prize competition. A public data feed alone is not a way to collect money. Availability and rules must be checked for the particular market; do not assume an international prediction-market listing is available through the US API. A live US category query returned no open weather markets during this research, which is a point-in-time result, not a permanent prohibition.

| # | Approach | Proposed source of an edge | Main unresolved problem |
| --- | --- | --- | --- |
| 1 | Temperature-distribution forecasting | Convert weather forecast uncertainty into chances for temperature ranges | The exact settlement station and market boundary matter; forecast accuracy is not profitability |
| 2 | Rainfall/snowfall threshold forecasting | Combine precipitation forecasts and observations for threshold contracts | Measurement quality, accumulation windows and rare outcomes |
| 3 | Exact-station correction | Learn systematic errors between a regional forecast and the actual resolving station | Historical bias can disappear; station observations can be delayed |
| 4 | Forecast-revision response | Reprice an event after a substantive official forecast update | The market may already have adjusted; no speed advantage demonstrated |
| 5 | Sports team-strength ratings | Use a simple team-rating model to estimate pregame outcomes | Public ratings may already be priced in; need calibrated probabilities |
| 6 | Confirmed lineup/injury updates | Recompute an outcome estimate when official player availability changes | Free information can arrive late; severity is difficult to quantify |
| 7 | Sports fatigue and weather adjustment | Combine rest days, travel and outdoor conditions | Small historical effects can be noise; live data rights may cost money |
| 8 | Tournament-path forecasting | Update championship chances when a bracket or opponent changes | Dependent outcomes, long holding periods, fees and already-adjusted prices |
| 9 | Inflation nowcasting | Estimate a release using public price history and other observable data | The BLS historical API is not a guaranteed first-release speed feed |
| 10 | Employment-release nowcasting | Estimate payroll/unemployment ranges from public economic data | Revisions, noisy estimates and exact contract definitions |
| 11 | Energy-inventory forecasting | Estimate storage/inventory releases using EIA data and weather | Often needs a derivative or event contract not suitable for tiny stakes |
| 12 | Political public-record forecasting | Test whether changes in fundraising and other public records improve outcome probabilities | Fundraising is not a vote count; political models can be poorly calibrated |

NWS documentation supplies free forecasts and observations and also documents observation delays. BLS documents its public historical-data API. EIA supplies free energy data and an official release calendar. NBA publishes official injury reports. OpenFEC documents campaign-finance data. None of those providers promises a trading edge.

Sources:
- https://www.weather.gov/documentation/services-web-api
- https://www.bls.gov/audience/developers.htm
- https://www.bls.gov/bls/api_features.htm
- https://www.eia.gov/opendata/
- https://www.eia.gov/naturalgas/storage/
- https://official.nba.com/nba-injury-report-2026-27-season
- https://api.open.fec.gov/developers

## Other markets and structures

| # | Approach | Proposed source of income | Fit for a tiny bankroll |
| --- | --- | --- | --- |
| 13 | Classic commodity-channel breakout | Follow sustained moves above/below a prior price range in non-stock instruments | Paper first; actual futures can require substantial capital and have large losses |
| 14 | Crypto relative-value rotation | Trade changes in a relationship such as BTC versus ETH instead of only a dollar price | Small spot experiments may be possible; a ratio can keep diverging; it is not a hedge by itself |
| 15 | Spot/dated-futures basis capture | Match spot exposure against a dated futures contract and seek the initial spread | Poor fit for $1: multiple legs, collateral, execution and counterparty risks |
| 16 | Funding-rate capture | Hedge spot with a perpetual position and seek funding payments | Advanced; funding can reverse and margin/liquidation risks remain |
| 17 | Stablecoin deviation/recovery | Buy below the intended peg and sell if it recovers | It may never recover; small spreads may not cover costs |
| 18 | Automated liquidity provision | Earn swap fees by supplying assets to a liquidity pool | Usually a poor tiny-budget fit because of gas, inventory losses and contract risk |

Older channel-breakout and trend-following systems are documented; they have not been forgotten and are still researched. Past institutional results do not establish profitable $1 retail execution. Kraken documents funding capture and its failure modes. Coinbase documents derivatives risks, stablecoin depegging and liquidity-pool losses.

Sources:
- https://www.cmegroup.com/content/dam/cmegroup/education/files/jpm-momentum-strategies-2015-04-15.pdf
- https://www.cmegroup.com/content/dam/cmegroup/education/files/Lintner_Revisited_Quantitative_Analysis.pdf
- https://www.kraken.com/learn/futures-trading-funding-rate-arbitrage
- https://help.coinbase.com/en/prime/derivatives/derivatives-risk-disclosures
- https://www.coinbase.com/learn/crypto-basics/why-do-stablecoins-depeg
- https://help.coinbase.com/en/coinbase/trading-and-funding/advanced-trade/defi-investment-risks

## Prediction and data-science prizes

| # | Approach | How payment could happen | Main catch |
| --- | --- | --- | --- |
| 19 | Metaculus forecasting bot | Win a bot-eligible forecasting tournament | Competitive, intermittent prizes; not daily wages; specific competition rules govern |
| 20 | Kaggle competition pipeline | Automate model training/inference/submission in an eligible prize competition | Requires substantial project work and competitive skill; each contest has its own rules and prize conditions |
| 21 | Numerai Crypto prediction model | Submit crypto predictions and receive positive staking payouts | NMR capital is at risk of being burned; token price risk and compute costs also matter |

Metaculus distinguishes bot-eligible tournaments from human competitions. MiniBench rounds occur every two weeks, but its prizes are paid with seasonal tournament prizes, not every two weeks. Free LLM credits are application-based, not guaranteed. Kaggle supports API submissions, but competition participation and automation must follow the selected contest's rules. Numerai explicitly ties staking to payouts and burns; it is not free guaranteed income.

Sources:
- https://www.metaculus.com/futureeval/participate/
- https://www.metaculus.com/notebooks/38928/bot-tournament-resources-page/
- https://www.kaggle.com/docs/competitions
- https://www.kaggle.com/docs/api
- https://docs.numer.ai/numerai-tournament/faq
- https://docs.numer.ai/numerai-tournament/staking

## Unusual combinations to investigate: unproven hypotheses

| # | Proposed combination | What we would test | Why this is not an established money method |
| --- | --- | --- | --- |
| 22 | Settlement-twin scanner | Compare separate contracts only after proving their resolver, threshold, timing, cancellation and payout rules are identical; look for a net executable mismatch | Similar wording is insufficient; both legs must actually fill and settle consistently. Buying both sides in one normal binary order book is not a free-profit trick |
| 23 | Calibrated weather ensemble plus station correction | Combine independent forecasts, learned local station bias and actual contract boundaries; abstain when uncertainty is high | Combining weak forecasts can just produce a more confident weak forecast; must prove out-of-sample improvement |
| 24 | Related-event spillover watcher | Recompute a related event's probability after a verified official event changes its prerequisites or opponent/path | The secondary market may already reflect the event, and an apparent delay may be stale data |
| 25 | Funding-clock spot-rebound study | Investigate whether spot-price moves around public funding intervals show a repeatable reversal after costs, without opening leveraged derivatives | A timing pattern may be chance, too crowded or vanish when traded; a funding timestamp alone creates no edge |

These are my proposed research combinations, not claims of original invention or profitability. Data collection, walk-forward testing and realistic execution are required before paper trading can say anything useful. The one-minute free-host scheduler suits slower experiments; it does not establish a latency advantage.

## Suggested research order for this project

1. Finish the five selected modules and compare their separate $1 cohorts under shared paper risk limits.
2. Explore temperature forecasting and exact-station correction as a low-cost data experiment, then verify an accessible market or eligible prize route before any stake.
3. Explore bot-eligible forecasting prizes as a no-wager alternative, while acknowledging irregular payment and competition.
4. Defer leveraged basis/funding positions, liquidity pools and high-speed arbitrage for a tiny live bankroll.

Success should mean positive net results under realistic costs over a sufficiently long untouched test period, not the highest win rate, the prettiest backtest or the most trades.
