// tests/tc02-login-invalid.spec.js
/*
  TC02 - Enter an invalid password
  Starting state : Fresh browser, not logged in, login page at "/"
  Inputs         : username = standard_user, password = wrong_password
  Steps          : 1. Open the login page
                   2. Enter a valid username and a wrong password
                   3. Click Login
  Expected result: An error message appears and the user stays on the login page
*/
const { test, expect } = require('./fixtures');
const { USERS } = require('../utils/testData');

test('TC02 - invalid password shows an error and stays on login', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.login({ username: USERS.standard.username, password: 'wrong_password' });

  await expect(loginPage.error).toBeVisible();
  await expect(loginPage.error).toContainText('do not match any user');

  // Still on the login page: URL unchanged and login button still there
  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(loginPage.loginButton).toBeVisible();
  await expect(inventoryPage.container).toHaveCount(0);
});
