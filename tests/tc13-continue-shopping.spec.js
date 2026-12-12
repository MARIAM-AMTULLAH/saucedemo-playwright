// tests/tc13-continue-shopping.spec.js
/*
  TC13 - Add a product, open the cart, then select Continue Shopping
  Starting state : Fresh browser, logged in as standard_user, cart empty
  Inputs         : Product = "Sauce Labs Backpack"
  Steps          : 1. Log in and add the backpack
                   2. Open the cart
                   3. Click Continue Shopping
                   4. Open the cart again
  Expected result: The inventory reopens and the selected product is still in the cart on return
*/
const { test, expect } = require('./fixtures');
const { PRODUCTS } = require('../utils/testData');

test('TC13 - Continue Shopping returns to inventory and keeps the cart item', async ({ page, loggedIn, cartPage }) => {
  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.openCart();
  await expect(page).toHaveURL(/cart\.html/);

  await cartPage.continueShopping();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(loggedIn.container).toBeVisible();
  await expect(loggedIn.cartBadge).toHaveText('1');
  await expect(loggedIn.removeButton(PRODUCTS.backpack)).toBeVisible();

  // The product is still in the cart on return
  await loggedIn.openCart();
  await expect(cartPage.itemNames).toHaveCount(1);
  await expect(cartPage.itemNames).toHaveText(PRODUCTS.backpack.name);
});
