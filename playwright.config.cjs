const { defineConfig } = require('@playwright/test')

const baseURL = 'http://127.0.0.1:4173'

module.exports = defineConfig({
  testDir: './practice/tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, trace: 'retain-on-failure' },
  webServer: {
    command: 'npm start',
    url: baseURL,
    env: { PORT: '4173' },
  },
})
