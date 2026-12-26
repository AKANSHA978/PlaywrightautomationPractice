const { HealerAgent } = require('../agents/healerAgent');

class LoginPage {
    constructor(page, testInfo) {
        this.page = page;
        this.healer = new HealerAgent(page, testInfo);
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async login(username, password) {
        await this.healer.perform(
            'username field',
            this.usernameInput,
            [{
                locator: this.page.getByPlaceholder('Username', { exact: true }),
                strategy: 'Username placeholder'
            }],
            locator => locator.fill(username)
        );
        await this.healer.perform(
            'password field',
            this.passwordInput,
            [{
                locator: this.page.getByPlaceholder('Password', { exact: true }),
                strategy: 'Password placeholder'
            }],
            locator => locator.fill(password)
        );
        await this.healer.perform(
            'login button',
            this.loginButton,
            [{
                locator: this.page.getByRole('button', { name: 'Login', exact: true }),
                strategy: 'button role and accessible name'
            }],
            locator => locator.click()
        );
    }
}

module.exports = { LoginPage };