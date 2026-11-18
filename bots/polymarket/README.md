# Polymarket bot: GitHub-managed market reader

This folder runs independently of the Norse Nomad website. It targets the existing Cloudflare Worker `polymarket-paper-bot`.

## What exists now

- Reads ten markets from the public Polymarket US API.
- Shows displayed quotes when its public page is opened.
- Includes a once-per-minute cron configuration; it takes effect only after a successful deployment.
- Logs scheduled results in Cloudflare. Logs have limited retention and are not a permanent trade ledger.
- Rejects POST requests; never calls a trading endpoint and needs no Polymarket credentials.

This is the connection-test stage. It does not estimate fair probabilities, select bets, simulate fills, save a paper portfolio, or place real orders. The name "paper bot" describes the intended project, not completed trading functionality. No profitable strategy has been demonstrated.

## One-time Cloudflare connection

Use the Cloudflare account in which the current Worker already exists. Open Workers & Pages, select **polymarket-paper-bot**, then **Settings > Builds** and connect a Git repository. Labels can vary slightly.

Use these settings:

| Setting | Value |
| --- | --- |
| Repository | NorseNomads/norse-nomad |
| Production branch | codex/polymarket-bot |
| Root directory | bots/polymarket |
| Build command | npm test |
| Deploy command | npm run deploy |
| Build watch paths, if offered | bots/polymarket/** |

Keep preview/non-production deployment disabled for this Worker. Review any automatically suggested command and replace it with the deploy command above; `wrangler versions upload` alone does not enable the cron configuration. Workers Builds installs the folder's locked dependencies before building.

Cloudflare may ask you to authorize its GitHub integration. That is an account-access step for the owner to review. No sign-in password, Cloudflare token, or Polymarket secret belongs in this repository or chat.

After a successful build, the deployed cron setting should show `* * * * *`. Allow up to 15 minutes for a new cron trigger to propagate, then check Cloudflare's recent invocation logs for a scheduled run. Refreshing the public page verifies HTTP reads only; it does not prove the cron ran.

For later updates, changes pushed to the selected branch and folder trigger a build and deployment. This repository's website deployment uses its own main branch; this bot branch need not be merged to use it. Changing the selected branch or merging this draft requires revisiting the integration settings.

## Local checks

```sh
cd bots/polymarket
npm ci
npm test
npm run check
```

No credentials are required for tests or dry-run bundling. Local tests use mock responses; a separate live public read is needed to verify connectivity from a new hosting location.

## Costs and next steps

The code uses no paid AI API and requests a single market-list response per scheduled run. Use Workers Free and the included build quota; do not enable a paid plan or paid add-ons for this stage. Free services have quotas and are not an uptime guarantee.

Next development: choose a market and an explicit forecasting method, add persistent paper-trade records with realistic fees and fill handling, then evaluate results. Do not treat a low contract price as evidence that it is underpriced. A profitable week alone does not establish that a strategy will keep making money.

Official references:
- https://docs.polymarket.us/api-reference/introduction
- https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/
- https://developers.cloudflare.com/workers/configuration/cron-triggers/
