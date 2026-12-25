const { test, expect } = require('../fixtures/Pages.fixture');
const { products } = require('../testData/products');
const { checkoutCustomer } = require('../testData/customer');

test.describe('Checkout', () => {
    test('validates required customer information', async ({
        page,
        standardUser,
        inventoryPage,
        cartPage,
        checkoutPage
    }) => {
        await inventoryPage.addToCart(products[0].name);
        await inventoryPage.openCart();
        await cartPage.clickCheckout();

        await checkoutPage.clickContinue();
        await expect(checkoutPage.errorMessage).toContainText('First Name is required');

        await checkoutPage.firstNameInput.fill(checkoutCustomer.firstName);
        await checkoutPage.clickContinue();
        await expect(checkoutPage.errorMessage).toContainText('Last Name is required');

        await checkoutPage.lastNameInput.fill(checkoutCustomer.lastName);
        await checkoutPage.clickContinue();
        await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
    });

    test('cancel returns from information step to the cart', async ({
        page,
        standardUser,
        inventoryPage,
        cartPage,
        checkoutPage
    }) => {
        await inventoryPage.addToCart(products[0].name);
        await inventoryPage.openCart();
        await cartPage.clickCheckout();
        await expect(checkoutPage.informationTitle).toBeVisible();

        await checkoutPage.cancel();

        await expect(page).toHaveURL(/cart\.html/);
        await expect(cartPage.getProduct(products[0].name)).toBeVisible();
    });

    test('reviews correct totals and completes an order', { tag: '@smoke' }, async ({
        page,
        standardUser,
        inventoryPage,
        cartPage,
        checkoutPage
    }) => {
        const selectedProducts = products.slice(0, 2);
        for (const product of selectedProducts) {
            await inventoryPage.addToCart(product.name);
        }
        await inventoryPage.openCart();
        await cartPage.clickCheckout();
        await checkoutPage.enterCustomerInformation(
            checkoutCustomer.firstName,
            checkoutCustomer.lastName,
            checkoutCustomer.postalCode
        );
        await checkoutPage.clickContinue();

        await expect(checkoutPage.overviewTitle).toBeVisible();
        await expect(checkoutPage.summaryItems).toHaveCount(selectedProducts.length);
        const subtotal = await checkoutPage.getPrice(checkoutPage.subtotalLabel);
        const tax = await checkoutPage.getPrice(checkoutPage.taxLabel);
        const total = await checkoutPage.getPrice(checkoutPage.totalLabel);
        const expectedSubtotal = selectedProducts.reduce((sum, product) => sum + product.price, 0);

        expect(subtotal).toBe(expectedSubtotal);
        expect(total).toBeCloseTo(subtotal + tax, 2);

        await checkoutPage.finishOrder();
        await expect(checkoutPage.confirmationMessage).toBeVisible();
        await expect(page).toHaveURL(/checkout-complete\.html/);

        await checkoutPage.backToHome();
        await expect(inventoryPage.productsHeading).toBeVisible();
        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    });
});
