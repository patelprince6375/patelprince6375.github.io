import { defineConfig, devices } from '@playwright/test';
import { site } from './src/data/site.ts';

const chrome = { ...devices['Desktop Chrome'], channel: 'chrome' };

/** Runs against the production build in dist/, so run `npm run build` first. */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: {
    baseURL: `http://localhost:4173${site.basePath}`,
    contextOptions: { reducedMotion: 'reduce' },
  },
  webServer: {
    command: 'npm run preview',
    url: `http://localhost:4173${site.basePath}`,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'desktop', use: { ...chrome, viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', use: { ...chrome, viewport: { width: 820, height: 1180 } } },
    { name: 'mobile', use: { ...chrome, viewport: { width: 375, height: 812 }, hasTouch: true } },
  ],
});
