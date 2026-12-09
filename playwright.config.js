// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Where the test files live
  testDir: './tests',

  // Tests run in parallel; each test gets its own fresh browser context
  fullyParallel: true,

  // In CI, fail the build if someone accidentally left test.only in the code
  forbidOnly: !!process.env.CI,

  // No automatic retries: a failed assertion must fail the job
  retries: 0,

  // Fewer parallel workers on the CI machine so it stays stable
  workers: process.env.CI ? 2 : undefined,

  // Report formats: console list + HTML report (never auto-open a browser)
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    // Lets tests use page.goto('/') instead of the full URL
    baseURL: 'https://www.saucedemo.com',

    // SauceDemo marks elements with data-test="..." (not data-testid)
    testIdAttribute: 'data-test',

    // Run without a visible browser window
    headless: true,

    // Evidence for failed tests
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
