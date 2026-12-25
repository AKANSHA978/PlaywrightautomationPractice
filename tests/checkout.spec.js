
const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('Complete Backpack Purchase', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Step 1: Login
    await page.goto('/');
    await loginPage.login('standard_user', 'secret_sauce');

    // Step 2: Add Backpack
    await inventoryPage.addBackpackToCart();

    // Step 3: Open Cart
    await inventoryPage.openCart();

    // Step 4: Verify Cart
    await expect(cartPage.backpackName).toBeVisible();

    // Step 5: Checkout
    await cartPage.clickCheckout();

    // Step 6: Enter Customer Details
    await checkoutPage.enterCustomerInformation(
        'Test',
        'User',
        '452001'
    );

    await checkoutPage.clickContinue();

    // Step 7: Verify Overview
    await expect(checkoutPage.overviewTitle).toBeVisible();

    // Step 8: Finish Order
    await checkoutPage.finishOrder();

    // Step 9: Verify Confirmation
    await expect(checkoutPage.confirmationMessage).toBeVisible();

});
