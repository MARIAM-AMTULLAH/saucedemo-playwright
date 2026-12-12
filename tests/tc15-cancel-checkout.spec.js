// tests/tc15-cancel-checkout.spec.js
/*
  TC15 - Start checkout and cancel on the customer information page
  Starting state : Fresh browser, logged in, cart holds Sauce Labs Backpack
  Inputs         : (none, no customer details entered)
  Steps          : 1. Log in and add the backpack
                   2. Open the cart and click Checkout
                   3. On the customer information page click Cancel
  Expected result: The cart reopens with the selected product still present
*/
const { test, expect } = require('./fixtures');
const { PRODUCTS } = require('../utils/testData');

test('TC15 - cancelling checkout returns to the cart with the item', async ({ page, loggedIn, cartPage, checkoutPage }) => {
  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.openCart();
  await cartPage.checkout();
  await expect(page).toHaveURL(/checkout-step-one\.html/);

  await checkoutPage.cancel();

  await expect(page).toHaveURL(/cart\.html/);
  await expect(cartPage.itemNames).toHaveText(PRODUCTS.backpack.name);
  await expect(cartPage.items).toHaveCount(1);
});
