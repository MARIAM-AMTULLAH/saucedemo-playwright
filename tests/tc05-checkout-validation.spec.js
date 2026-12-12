// tests/tc05-checkout-validation.spec.js
/*
  TC05 - Start checkout with an item, omit a required field
  Starting state : Fresh browser, logged in, cart holds Sauce Labs Backpack
  Inputs         : first name = (empty), last name = Khan, postal code = 54000
  Steps          : 1. Log in and add the backpack
                   2. Open the cart and click Checkout
                   3. Leave First Name empty, fill the other fields
                   4. Click Continue
  Expected result: A validation message appears and checkout cannot advance
*/
const { test, expect } = require('./fixtures');
const { CUSTOMER, PRODUCTS } = require('../utils/testData');

test('TC05 - missing first name shows validation and blocks checkout', async ({ page, loggedIn, cartPage, checkoutPage }) => {
  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.openCart();
  await cartPage.checkout();
  await expect(page).toHaveURL(/checkout-step-one\.html/);

  await checkoutPage.fillInfo({ ...CUSTOMER, firstName: '' });
  await checkoutPage.continue();

  await expect(checkoutPage.error).toBeVisible();
  await expect(checkoutPage.error).toContainText('First Name is required');

  // Checkout did not advance
  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await expect(page).not.toHaveURL(/checkout-step-two\.html/);
});
