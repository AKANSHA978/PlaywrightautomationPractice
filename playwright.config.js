
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    fullyParallel: true,

    retries: 0,

    workers: 2,

    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        ['allure-playwright']
    ],

    use: {
        baseURL: 'https://www.saucedemo.com',

        browserName: 'chromium',

        headless: true,

        screenshot: 'only-on-failure',

        trace: 'retain-on-failure'
    }
});
