// tests/tc04-remove-from-cart.spec.js
/*
  TC04 - Add a product, then remove it
  Starting state : Fresh browser, logged in as standard_user, cart empty
  Inputs         : Product = "Sauce Labs Backpack"
  Steps          : 1. Log in
                   2. Add Sauce Labs Backpack
                   3. Open the cart
                   4. Click Remove on the backpack
  Expected result: The named product disappears and the cart is empty
*/
const { test, expect } = require('./fixtures');
const { PRODUCTS } = require('../utils/testData');

test('TC04 - removed product disappears and the cart is empty', async ({ page, loggedIn, cartPage }) => {
  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.openCart();

  // Precondition: the product is really in the cart before we remove it
  await expect(cartPage.itemNames).toHaveCount(1);
  await expect(cartPage.itemNames).toHaveText(PRODUCTS.backpack.name);

  await cartPage.remove(PRODUCTS.backpack);

  await expect(page.getByText(PRODUCTS.backpack.name)).toHaveCount(0);
  await expect(cartPage.items).toHaveCount(0);
  await expect(loggedIn.cartBadge).toHaveCount(0);
});
