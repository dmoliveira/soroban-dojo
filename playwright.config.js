import { defineConfig } from '@playwright/test';

const serverMode = process.env.PLAYWRIGHT_SERVER_MODE || 'dev';
const port = Number(process.env.PLAYWRIGHT_PORT ?? (serverMode === 'preview' ? 4331 : 4321));
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PLAYWRIGHT_PORT');
const localBaseURL = `http://127.0.0.1:${port}/soroban-dojo/`;
const configuredBaseURL = process.env.PLAYWRIGHT_BASE_URL || localBaseURL;
const baseURL = configuredBaseURL.endsWith('/') ? configuredBaseURL : `${configuredBaseURL}/`;
const usesExternalServer = Boolean(process.env.PLAYWRIGHT_BASE_URL);
const astroCli = 'node ./node_modules/astro/bin/astro.mjs';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'list' : 'html',
  webServer: usesExternalServer ? undefined : {
    command: serverMode === 'preview'
      ? `${astroCli} preview --host 127.0.0.1 --port ${port}`
      : `${astroCli} dev --host 127.0.0.1 --port ${port}`,
    env: {
      ASTRO_DEV_BACKGROUND: '0',
      ASTRO_PREVIEW_BACKGROUND: '0',
    },
    url: localBaseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  use: {
    baseURL,
    headless: true,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
      },
    },
  ],
});
