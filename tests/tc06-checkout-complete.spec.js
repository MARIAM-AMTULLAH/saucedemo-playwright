// tests/tc06-checkout-complete.spec.js
/*
  TC06 - Complete checkout using valid sample details
  Starting state : Fresh browser, logged in, cart holds Sauce Labs Backpack
  Inputs         : first name = Ayesha, last name = Khan, postal code = 54000
  Steps          : 1. Log in and add the backpack
                   2. Open the cart, click Checkout
                   3. Fill valid details, click Continue
                   4. Click Finish on the overview page
  Expected result: The order confirmation appears
*/
const { test, expect } = require('./fixtures');
const { CUSTOMER, PRODUCTS } = require('../utils/testData');

test('TC06 - valid checkout shows the order confirmation', async ({ page, loggedIn, cartPage, checkoutPage }) => {
  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.openCart();
  await cartPage.checkout();

  await checkoutPage.fillInfo(CUSTOMER);
  await checkoutPage.continue();
  await expect(page).toHaveURL(/checkout-step-two\.html/);

  await checkoutPage.finish();

  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
