// tests/fixtures.js
// Extends Playwright's `test` so every test can ask for ready-made page objects:
//   test('...', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => { ... })
// Each test still gets its own fresh browser context, so nothing is shared.
const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { USERS } = require('../utils/testData');

const test = base.test.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),

  // Same as inventoryPage, but already logged in as standard_user.
  loggedIn: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.login(USERS.standard);
    await use(inventoryPage);
  },
});

module.exports = { test, expect: base.expect };
