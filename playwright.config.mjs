import { defineConfig, devices } from '@playwright/test';

// Set SKELDVIK_BASE_URL to check a deployed site. Each test gets an isolated
// browser context, so production checks never erase a visitor's settlement.
export default defineConfig({
  testDir: './tests/browser',
  timeout: 60000,
  use: {
    baseURL: process.env.SKELDVIK_BASE_URL || 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {},
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
  ],
  webServer: process.env.SKELDVIK_BASE_URL ? undefined : {
    command: 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI,
  },
});
