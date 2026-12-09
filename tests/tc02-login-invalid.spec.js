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
const { test, expect } = require('@playwright/test');
const { BASE_USERS, login } = require('./helpers');

test('TC02 - invalid password shows an error and stays on login', async ({ page }) => {
  await login(page, { username: BASE_USERS.standard.username, password: 'wrong_password' });

  await expect(page.getByTestId('error')).toBeVisible();
  await expect(page.getByTestId('error')).toContainText('do not match any user');

  // Still on the login page: URL unchanged and login button still there
  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('login-button')).toBeVisible();
  await expect(page.getByTestId('inventory-container')).toHaveCount(0);
});
