const { test, expect } = require('../fixtures/Pages.fixture');

test.describe('Application navigation and session state', () => {
    test('logout returns to the login page', { tag: '@smoke' }, async ({
        page,
        standardUser,
        inventoryPage,
        loginPage
    }) => {
        await inventoryPage.logout();

        await expect(page).toHaveURL('/');
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('reset app state clears the cart', async ({ page, standardUser, inventoryPage }) => {
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

        await inventoryPage.resetAppState();

        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    });
});
