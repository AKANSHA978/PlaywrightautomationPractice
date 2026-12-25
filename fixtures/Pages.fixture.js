const { test: base, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { demoUsers } = require('../testData/users');

const test = base.extend({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },
    standardUser: async ({ page, loginPage, inventoryPage }, use) => {
        await page.goto('/');
        await loginPage.login(
            demoUsers.standard.username,
            demoUsers.standard.password
        );
        await expect(inventoryPage.productsHeading).toBeVisible();
        await use(true);
    }
});

module.exports = { test, expect };