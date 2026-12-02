import { defineConfig, devices } from '@playwright/test';

// e2e roda contra o servidor de produção buildado (rules/tests.md).
const PORT = 4329;

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://127.0.0.1:${PORT}`, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node dist/server/entry.mjs',
    url: `http://127.0.0.1:${PORT}/api/health`,
    env: { HOST: '127.0.0.1', PORT: String(PORT) },
    reuseExistingServer: false,
  },
});
