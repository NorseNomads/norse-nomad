# Skeldvik browser journeys

Run `npm install`, `npx playwright install chromium`, then `npm run test:browser`.

By default Playwright starts the local Vite server. To check production instead:

```sh
SKELDVIK_BASE_URL=https://norsenomad.com npm run test:browser
```

The GitHub Actions **Skeldvik browser journeys** workflow also accepts a deployed base URL through **Run workflow**. An empty URL tests the checked-out source locally. A successful local run is not evidence of a production deployment.

Four journeys cover both harbor endings on desktop Chromium and a Pixel 7 viewport. Each uses a new isolated browser context, enters through onboarding, completes all seven objectives and decisions through the UI, resolves the storm, checks the journal, checks save persistence on days three and seven, and checks the day-eight afterword after another reload. No save data is seeded or edited. Pixel emulation does not replace real-device testing.

Failure traces are uploaded by Actions. Older-save migration and the separate three-clue mystery are outside this browser suite; engine tests cover migration separately.
