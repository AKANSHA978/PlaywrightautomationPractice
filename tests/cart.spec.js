
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

test('Verify Backpack in Cart', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Login
    await page.goto('/');
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Verify cart
    await expect(cartPage.cartHeading).toBeVisible();
    await expect(cartPage.backpackName).toBeVisible();

    // Verify checkout button
    await expect(cartPage.checkoutButton).toBeVisible();

});
