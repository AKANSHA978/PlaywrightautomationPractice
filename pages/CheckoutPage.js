
class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.cancelButton = page.locator('#cancel');
        this.backHomeButton = page.locator('#back-to-products');
        this.informationTitle = page.getByText('Checkout: Your Information', { exact: true });
        this.overviewTitle = page.getByText('Checkout: Overview', { exact: true });
        this.confirmationMessage = page.getByText('Thank you for your order!', { exact: true });
        this.errorMessage = page.locator('[data-test="error"]');
        this.subtotalLabel = page.locator('.summary_subtotal_label');
        this.taxLabel = page.locator('.summary_tax_label');
        this.totalLabel = page.locator('.summary_total_label');
        this.summaryItems = page.locator('.cart_item');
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

    async cancel() {
        await this.cancelButton.click();
    }

    async backToHome() {
        await this.backHomeButton.click();
    }

    async getPrice(locator) {
        const text = await locator.innerText();
        const match = text.match(/\$([0-9]+\.[0-9]{2})/);
        if (!match) {
            throw new Error(`Could not read a price from "${text}"`);
        }
        return Number(match[1]);
    }
}

module.exports = { CheckoutPage };
