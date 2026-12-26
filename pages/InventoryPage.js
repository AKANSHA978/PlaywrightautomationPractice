
const { HealerAgent } = require('../agents/healerAgent');

class InventoryPage {
    constructor(page, testInfo) {
        this.page = page;
        this.healer = new HealerAgent(page, testInfo);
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
        await this.healer.perform(
            'product sort control',
            this.sortSelect,
            [{
                locator: this.page.getByRole('combobox'),
                strategy: 'combobox role'
            }],
            locator => locator.selectOption(option)
        );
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
        await this.healer.perform(
            'shopping cart link',
            this.cartLink,
            [{
                locator: this.page.locator('[data-test="shopping-cart-link"]'),
                strategy: 'shopping-cart test attribute'
            }],
            locator => locator.click()
        );
    }

    async openMenu() {
        await this.healer.perform(
            'menu button',
            this.menuButton,
            [{
                locator: this.page.getByRole('button', { name: 'Open Menu', exact: true }),
                strategy: 'button role and accessible name'
            }],
            locator => locator.click()
        );
    }

    async logout() {
        await this.openMenu();
        await this.healer.perform(
            'logout link',
            this.logoutLink,
            [{
                locator: this.page.getByRole('link', { name: 'Logout', exact: true }),
                strategy: 'link role and accessible name'
            }],
            locator => locator.click()
        );
    }

    async resetAppState() {
        await this.openMenu();
        await this.healer.perform(
            'reset app state link',
            this.resetAppStateLink,
            [{
                locator: this.page.getByRole('link', { name: 'Reset App State', exact: true }),
                strategy: 'link role and accessible name'
            }],
            locator => locator.click()
        );
    }
}

module.exports = { InventoryPage };
