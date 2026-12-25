
class InventoryPage {
    constructor(page) {
        this.page = page;
        this.productCards = page.locator('.inventory_item');
        this.sortSelect = page.locator('[data-test="product-sort-container"]');
        this.cartLink = page.locator('.shopping_cart_link');
        this.productsHeading = page.getByText('Products', {
            exact: true
        });
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.resetAppStateLink = page.locator('#reset_sidebar_link');
    }

    getProductCard(name) {
        return this.productCards.filter({ hasText: name });
    }

    async getProductNames() {
        return this.productCards.locator('.inventory_item_name').allTextContents();
    }

    async getProductPrices() {
        const values = await this.productCards.locator('.inventory_item_price').allTextContents();
        return values.map(value => Number(value.replace('$', '')));
    }

    async sortProducts(option) {
        await this.sortSelect.selectOption(option);
    }

    async addToCart(name) {
        await this.getProductCard(name).getByRole('button', { name: 'Add to cart' }).click();
    }

    async removeFromInventory(name) {
        await this.getProductCard(name).getByRole('button', { name: 'Remove' }).click();
    }

    async openProduct(name) {
        await this.getProductCard(name)
            .locator('[data-test$="-title-link"]')
            .click();
    }

    async openCart() {
        await this.cartLink.click();
    }

    async openMenu() {
        await this.menuButton.click();
    }

    async logout() {
        await this.openMenu();
        await this.logoutLink.click();
    }

    async resetAppState() {
        await this.openMenu();
        await this.resetAppStateLink.click();
    }
}

module.exports = { InventoryPage };
