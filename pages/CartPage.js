
class CartPage {

    constructor(page) {
        this.page = page;

        // Cart page heading
        this.cartHeading = page.getByText('Your Cart', {
            exact: true
        });

        // Backpack product in cart
        this.backpackName = page.getByText('Sauce Labs Backpack', {
            exact: true
        });

        // Checkout button
        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout'
        });

        // Continue shopping button
        this.continueShoppingButton = page.getByRole('button', {
            name: 'Continue Shopping'
        });
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

module.exports = { CartPage };
