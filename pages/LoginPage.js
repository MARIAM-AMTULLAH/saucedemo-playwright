// pages/LoginPage.js
// Page object for the SauceDemo login screen ("/").

class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/');
  }

  // Opens the login page and signs in with the given user ({ username, password }).
  async login(user) {
    await this.goto();
    await this.username.fill(user.username);
    await this.password.fill(user.password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
