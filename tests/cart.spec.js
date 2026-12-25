const { test, expect } = require('../fixtures/Pages.fixture');
const { products } = require('../testData/products');

test.describe('Shopping cart', () => {
    test('shows selected products and preserves them when continuing shopping', async ({
        page,
        standardUser,
        inventoryPage,
        cartPage
    }) => {
        const selected = products.slice(0, 2).map(product => product.name);
        for (const name of selected) {
            await inventoryPage.addToCart(name);
        }

        await inventoryPage.openCart();
        await expect(cartPage.cartHeading).toBeVisible();
        await expect(await cartPage.getProductNames()).toEqual(selected);
        await expect(cartPage.checkoutButton).toBeVisible();

        await cartPage.continueShopping();
        await expect(inventoryPage.productsHeading).toBeVisible();
        await inventoryPage.openCart();
        await expect(await cartPage.getProductNames()).toEqual(selected);
    });

    test('removes a product from the cart and updates the badge', async ({
        page,
        standardUser,
        inventoryPage,
        cartPage
    }) => {
        const [removed, remaining] = products;
        await inventoryPage.addToCart(removed.name);
        await inventoryPage.addToCart(remaining.name);
        await inventoryPage.openCart();

        await cartPage.removeProduct(removed.name);

        await expect(await cartPage.getProductNames()).toEqual([remaining.name]);
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });

    test('cart is empty for a new session', async ({ standardUser, inventoryPage, cartPage }) => {
        await inventoryPage.openCart();

        await expect(cartPage.cartItems).toHaveCount(0);
        await expect(cartPage.cartHeading).toBeVisible();
    });
});
