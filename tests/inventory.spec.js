const { test, expect } = require('../fixtures/Pages.fixture');
const { products } = require('../testData/products');

test.describe('Product inventory', () => {
    test('shows all products with their expected names and prices', async ({ standardUser, inventoryPage }) => {
        await expect(inventoryPage.productCards).toHaveCount(products.length);
        await expect(await inventoryPage.getProductNames()).toEqual(products.map(product => product.name));
        await expect(await inventoryPage.getProductPrices()).toEqual(
            products.map(product => product.price)
        );
    });

    for (const { option, label } of [
        { option: 'az', label: 'name ascending' },
        { option: 'za', label: 'name descending' }
    ]) {
        test(`sorts products by ${label}`, async ({ standardUser, inventoryPage }) => {
            await inventoryPage.sortProducts(option);
            const names = await inventoryPage.getProductNames();
            const sortedNames = [...names].sort((a, b) => a.localeCompare(b));
            if (option === 'za') {
                sortedNames.reverse();
            }
            expect(names).toEqual(sortedNames);
        });
    }

    for (const { option, label, compare } of [
        { option: 'lohi', label: 'price ascending', compare: (a, b) => a - b },
        { option: 'hilo', label: 'price descending', compare: (a, b) => b - a }
    ]) {
        test(`sorts products by ${label}`, async ({ standardUser, inventoryPage }) => {
            await inventoryPage.sortProducts(option);
            const prices = await inventoryPage.getProductPrices();
            expect(prices).toEqual([...prices].sort(compare));
        });
    }

    test('opens a product detail and returns to the inventory', async ({ page, standardUser, inventoryPage }) => {
        const product = products[0];
        await inventoryPage.openProduct(product.name);

        await expect(page).toHaveURL(/inventory-item\.html/);
        await expect(page.getByText(product.name, { exact: true })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();

        await page.getByRole('button', { name: 'Back to products' }).click();
        await expect(inventoryPage.productsHeading).toBeVisible();
    });

    test('adds a product to the cart from its detail page', async ({ page, standardUser, inventoryPage }) => {
        const product = products[0];
        await inventoryPage.openProduct(product.name);
        await expect(page).toHaveURL(/inventory-item\.html/);
        await expect(page.getByText(product.name, { exact: true })).toBeVisible();
        const detail = page.locator('.inventory_details');
        await detail.getByRole('button', { name: 'Add to cart' }).click();

        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await expect(detail.getByRole('button', { name: 'Remove' })).toBeVisible();
    });

    test('updates cart count when products are added and removed', async ({ page, standardUser, inventoryPage }) => {
        await inventoryPage.addToCart(products[0].name);
        await inventoryPage.addToCart(products[1].name);
        await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

        await inventoryPage.removeFromInventory(products[0].name);
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });
});
