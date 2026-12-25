
class CheckoutPage {

    constructor(page) {
        this.page = page;

        // Customer information fields
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');

        // Buttons
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.backHomeButton = page.locator('#back-to-products');

        // Checkout overview
        this.overviewTitle = page.getByText('Checkout: Overview', {
            exact: true
        });

        // Order confirmation
        this.confirmationMessage = page.getByText(
            'Thank you for your order!',
            { exact: true }
        );
    }

    async enterCustomerInformation(firstName, lastName, postalCode) {

        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);

    }

    async clickContinue() {
        await this.continueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async backToHome() {
        await this.backHomeButton.click();
    }
}

module.exports = { CheckoutPage };
