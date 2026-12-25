
class InventoryPage {

    constructor(page) {
        this.page = page;

        // Products container
        this.backpack = page.locator('.inventory_item')
            .filter({ hasText: 'Sauce Labs Backpack' });

        // Add to cart button for Backpack
        this.addBackpackButton = this.backpack.getByRole('button', {
            name: 'Add to cart'
        });

        // Shopping cart icon
        this.cartLink = page.locator('.shopping_cart_link');

        // Products heading
        this.productsHeading = page.getByText('Products', {
            exact: true
        });
    }

    async addBackpackToCart() {
        await this.addBackpackButton.click();
    }

    async openCart() {
        await this.cartLink.click();
    }
}

module.exports = { InventoryPage };
