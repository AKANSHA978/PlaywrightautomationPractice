
const { HealerAgent } = require('../agents/healerAgent');

class CheckoutPage {
    constructor(page, testInfo) {
        this.page = page;
        this.healer = new HealerAgent(page, testInfo);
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
        await this.healer.perform(
            'first name field',
            this.firstNameInput,
            [{
                locator: this.page.getByPlaceholder('First Name', { exact: true }),
                strategy: 'First Name placeholder'
            }],
            locator => locator.fill(firstName)
        );
        await this.healer.perform(
            'last name field',
            this.lastNameInput,
            [{
                locator: this.page.getByPlaceholder('Last Name', { exact: true }),
                strategy: 'Last Name placeholder'
            }],
            locator => locator.fill(lastName)
        );
        await this.healer.perform(
            'postal code field',
            this.postalCodeInput,
            [{
                locator: this.page.getByPlaceholder('Zip/Postal Code', { exact: true }),
                strategy: 'Zip/Postal Code placeholder'
            }],
            locator => locator.fill(postalCode)
        );
    }

    async clickContinue() {
        await this.healer.perform(
            'checkout continue button',
            this.continueButton,
            [{
                locator: this.page.getByRole('button', { name: 'Continue', exact: true }),
                strategy: 'button role and accessible name'
            }],
            locator => locator.click()
        );
    }

    async finishOrder() {
        await this.healer.perform(
            'finish order button',
            this.finishButton,
            [{
                locator: this.page.getByRole('button', { name: 'Finish', exact: true }),
                strategy: 'button role and accessible name'
            }],
            locator => locator.click()
        );
    }

    async cancel() {
        await this.healer.perform(
            'checkout cancel button',
            this.cancelButton,
            [{
                locator: this.page.getByRole('button', { name: 'Cancel', exact: true }),
                strategy: 'button role and accessible name'
            }],
            locator => locator.click()
        );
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
