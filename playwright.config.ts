import { defineConfig, devices } from '@playwright/test'

const remote = !!process.env.WEB_SERVER_URL

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    [process.env.CI ? 'github' : 'list'],
    ['html', { open: process.env.CI ? 'never' : 'on-failure' }],
    ['./tests/reporters/features.ts'],
  ],
  use: {
    baseURL: process.env.WEB_SERVER_URL || 'http://localhost:3000',

    trace: 'on-first-retry',
    launchOptions: {
      args: [
        '--host-resolver-rules=MAP *.googletagmanager.com ~NOTFOUND, MAP *.google-analytics.com ~NOTFOUND',
      ],
    },
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Galaxy S9+'] },
    },
  ],

  webServer: remote
    ? undefined
    : {
        command: 'npm run test',
        url: 'http://localhost:3000',
        reuseExistingServer: true,
        timeout: 20 * 60 * 1000,
      },
})
