// tests/tc03-add-to-cart.spec.js
/*
  TC03 - Add a named product and open the cart
  Starting state : Fresh browser, logged in as standard_user, cart empty
  Inputs         : Product = "Sauce Labs Backpack"
  Steps          : 1. Log in
                   2. Click "Add to cart" on Sauce Labs Backpack
                   3. Click the cart icon
  Expected result: The cart contains that product and shows quantity one
*/
const { test, expect } = require('./fixtures');
const { PRODUCTS } = require('../utils/testData');

test('TC03 - added product appears in the cart with quantity 1', async ({ page, loggedIn, cartPage }) => {
  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.openCart();

  await expect(page).toHaveURL(/cart\.html/);
  await expect(cartPage.items).toHaveCount(1);
  await expect(cartPage.itemNames).toHaveText(PRODUCTS.backpack.name);
  await expect(cartPage.quantities).toHaveText('1');
});
