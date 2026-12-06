const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:3001',
    ...devices['Pixel 5'],
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3001/demo',
    reuseExistingServer: true,
    timeout: 60000,
  },
});
