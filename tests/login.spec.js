const { test, expect } = require('../fixtures/Pages.fixture');
const { demoUsers } = require('../testData/users');

test.describe('Authentication', () => {
    test('standard user can log in', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
        await page.goto('/');
        await loginPage.login(demoUsers.standard.username, demoUsers.standard.password);

        await expect(page).toHaveURL(/inventory\.html/);
        await expect(inventoryPage.productsHeading).toBeVisible();
    });

    test('locked-out user is shown an explanatory error', async ({ page, loginPage }) => {
        await page.goto('/');
        await loginPage.login(demoUsers.lockedOut.username, demoUsers.lockedOut.password);

        await expect(loginPage.errorMessage).toContainText('locked out');
        await expect(page).toHaveURL('/');
    });

    for (const key of ['problem', 'performance', 'error', 'visual']) {
        const user = demoUsers[key];
        test(`${user.username} can access the inventory`, async ({ page, loginPage, inventoryPage }) => {
            await page.goto('/');
            await loginPage.login(user.username, user.password);

            await expect(page).toHaveURL(/inventory\.html/);
            await expect(inventoryPage.productsHeading).toBeVisible();
        });
    }

    test('invalid credentials are rejected', async ({ page, loginPage }) => {
        await page.goto('/');
        await loginPage.login('not_a_user', 'not_a_password');

        await expect(loginPage.errorMessage).toContainText(
            'Username and password do not match any user in this service'
        );
    });

    test('username and password are required', async ({ page, loginPage }) => {
        await page.goto('/');
        await loginPage.login('', '');
        await expect(loginPage.errorMessage).toContainText('Username is required');

        await loginPage.usernameInput.fill(demoUsers.standard.username);
        await loginPage.loginButton.click();
        await expect(loginPage.errorMessage).toContainText('Password is required');
    });
});
