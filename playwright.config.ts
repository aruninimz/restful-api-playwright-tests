import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 30_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://api.restful-api.dev',
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    }
  }
});
