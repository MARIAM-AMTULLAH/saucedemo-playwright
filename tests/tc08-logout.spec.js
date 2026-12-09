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
const { test, expect } = require('@playwright/test');
const { login } = require('./helpers');

test('TC08 - logout returns to the login form', async ({ page }) => {
  await login(page);
  await expect(page.getByTestId('inventory-container')).toBeVisible();

  await page.locator('#react-burger-menu-btn').click();
  await page.getByTestId('logout-sidebar-link').click();

  await expect(page.getByTestId('login-button')).toBeVisible();
  await expect(page.getByTestId('username')).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);
});
