import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 1,  // Use 1 worker to avoid Amazon rate-limiting
  reporter: [
    ['html', { outputFolder: 'html-report' }],
    ['list'],
    ['json', { outputFile: 'test-results.json' }],
    ['junit', { outputFile: 'junit-results.xml' }]
  ],
  use: {
    baseURL: 'https://www.amazon.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
  projects: [
    // Firefox is primary - most stable against Amazon anti-bot detection
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    // Optional: Chromium (may timeout due to Amazon anti-bot)
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },
    // WebKit disabled - use: npx playwright install webkit
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
  webServer: undefined,
  timeout: 180000,
  expect: {
    timeout: 10000,
  },
});
