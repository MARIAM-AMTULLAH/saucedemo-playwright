// tests/tc07-login-locked-out.spec.js
/*
  TC07 - Attempt login with the locked-out demo account
  Starting state : Fresh browser, not logged in, login page at "/"
  Inputs         : username = locked_out_user, password = secret_sauce
  Steps          : 1. Open the login page
                   2. Enter the locked-out credentials
                   3. Click Login
  Expected result: The error identifies a locked account and the login form stays visible
*/
const { test, expect } = require('./fixtures');
const { USERS } = require('../utils/testData');

test('TC07 - locked-out user sees a locked-account error', async ({ page, loginPage }) => {
  await loginPage.login(USERS.locked);

  await expect(loginPage.error).toBeVisible();
  await expect(loginPage.error).toContainText('locked out');

  // Login form is still shown
  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);
});
