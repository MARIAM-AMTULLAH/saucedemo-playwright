// tests/tc08-logout.spec.js
/*
  TC08 - Sign in and log out through the menu
  Starting state : Fresh browser, not logged in
  Inputs         : username = standard_user, password = secret_sauce
  Steps          : 1. Log in
                   2. Open the burger menu
                   3. Click Logout
  Expected result: The login form reappears
*/
const { test, expect } = require('./fixtures');

test('TC08 - logout returns to the login form', async ({ page, loggedIn, loginPage }) => {
  await expect(loggedIn.container).toBeVisible();

  await loggedIn.logout();

  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.username).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);
});
