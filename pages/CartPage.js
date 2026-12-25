
class CartPage {
    constructor(page) {
        this.page = page;
        this.cartHeading = page.getByText('Your Cart', {
            exact: true
        });
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout'
        });
        this.continueShoppingButton = page.getByRole('button', {
            name: 'Continue Shopping',
            exact: true
        });
    }

    getProduct(name) {
        return this.cartItems.filter({ hasText: name });
    }

    async getProductNames() {
        return this.cartItems.locator('.inventory_item_name').allTextContents();
    }

    async removeProduct(name) {
        await this.getProduct(name).getByRole('button', { name: 'Remove' }).click();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

module.exports = { CartPage };
