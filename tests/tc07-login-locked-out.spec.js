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
const { test, expect } = require('@playwright/test');
const { BASE_USERS, login } = require('./helpers');

test('TC07 - locked-out user sees a locked-account error', async ({ page }) => {
  await login(page, BASE_USERS.locked);

  await expect(page.getByTestId('error')).toBeVisible();
  await expect(page.getByTestId('error')).toContainText('locked out');

  // Login form is still shown
  await expect(page.getByTestId('username')).toBeVisible();
  await expect(page.getByTestId('password')).toBeVisible();
  await expect(page.getByTestId('login-button')).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);
});
