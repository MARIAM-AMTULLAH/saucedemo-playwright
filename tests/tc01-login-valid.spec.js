// tests/tc01-login-valid.spec.js
/*
  TC01 - Sign in with a valid demo account
  Starting state : Fresh browser, not logged in, login page at "/"
  Inputs         : username = standard_user, password = secret_sauce
  Steps          : 1. Open the login page
                   2. Enter the username and password
                   3. Click Login
  Expected result: The inventory (product list) is visible
*/
const { test, expect } = require('@playwright/test');
const { BASE_USERS, login } = require('./helpers');

test('TC01 - valid login shows the inventory', async ({ page }) => {
  await login(page, BASE_USERS.standard);

  await expect(page).toHaveURL(/cart\.html/); // TEMP: deliberately wrong assertion
  await expect(page.getByTestId('inventory-container')).toBeVisible();
});
