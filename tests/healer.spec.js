const { test, expect } = require('../fixtures/Pages.fixture');

test('Healer Agent uses unique login fallbacks and attaches evidence', async (
    { page, loginPage },
    testInfo
) => {
    await page.setContent(`
        <form>
            <input placeholder="Username">
            <input type="password" placeholder="Password">
            <button type="button">Login</button>
        </form>
    `);

    await loginPage.login('demo-user', 'demo-password');

    await expect(page.getByPlaceholder('Username')).toHaveValue('demo-user');
    await expect(page.getByPlaceholder('Password')).toHaveValue('demo-password');
    expect(testInfo.attachments.filter(
        attachment => attachment.name.startsWith('locator-healing-')
    )).toHaveLength(3);
});
