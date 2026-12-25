const { expect } = require('@playwright/test');
const { checkoutCustomer } = require('../testData/customer');
const { demoUsers } = require('../testData/users');
const { PlanSchema } = require('./planSchema');

const pageLocators = {
    productsPage: pages => pages.inventoryPage.productsHeading,
    cartPage: pages => pages.cartPage.cartHeading,
    checkoutInformation: pages => pages.checkoutPage.informationTitle,
    checkoutOverview: pages => pages.checkoutPage.overviewTitle,
    orderConfirmation: pages => pages.checkoutPage.confirmationMessage,
    loginPage: pages => pages.loginPage.loginButton
};

async function executePlan(pages, untrustedPlan) {
    const plan = PlanSchema.parse(untrustedPlan);

    for (const [index, step] of plan.steps.entries()) {
        try {
            switch (step.action) {
                case 'login': {
                    const user = Object.values(demoUsers).find(
                        candidate => candidate.username === step.target
                    );
                    await pages.page.goto('/');
                    await pages.loginPage.login(user.username, user.password);
                    break;
                }
                case 'sortProducts':
                    await pages.inventoryPage.sortProducts(step.target);
                    break;
                case 'addProduct':
                    await pages.inventoryPage.addToCart(step.target);
                    break;
                case 'removeFromInventory':
                    await pages.inventoryPage.removeFromInventory(step.target);
                    break;
                case 'removeFromCart':
                    await pages.cartPage.removeProduct(step.target);
                    break;
                case 'openProduct':
                    await pages.inventoryPage.openProduct(step.target);
                    break;
                case 'openCart':
                    await pages.inventoryPage.openCart();
                    break;
                case 'continueShopping':
                    await pages.cartPage.continueShopping();
                    break;
                case 'startCheckout':
                    await pages.cartPage.clickCheckout();
                    break;
                case 'fillCheckout':
                    await pages.checkoutPage.enterCustomerInformation(
                        checkoutCustomer.firstName,
                        checkoutCustomer.lastName,
                        checkoutCustomer.postalCode
                    );
                    break;
                case 'continueCheckout':
                    await pages.checkoutPage.clickContinue();
                    break;
                case 'finishOrder':
                    await pages.checkoutPage.finishOrder();
                    break;
                case 'logout':
                    await pages.inventoryPage.logout();
                    break;
                case 'resetApp':
                    await pages.inventoryPage.resetAppState();
                    break;
                case 'assertPage':
                    await expect(pageLocators[step.target](pages)).toBeVisible();
                    break;
                case 'assertProductVisible':
                    await expect(pages.page.getByText(step.target, { exact: true })).toBeVisible();
                    break;
                case 'assertCartCount': {
                    const badge = pages.page.locator('.shopping_cart_badge');
                    if (step.count === 0) {
                        await expect(badge).toHaveCount(0);
                    } else {
                        await expect(badge).toHaveText(String(step.count));
                    }
                    break;
                }
                default:
                    throw new Error(`Unsupported plan action: ${step.action}`);
            }
        } catch (error) {
            throw new Error(
                `Plan "${plan.title}" failed at step ${index + 1} (${step.action}): ${error.message}`,
                { cause: error }
            );
        }
    }
}

module.exports = { executePlan };
