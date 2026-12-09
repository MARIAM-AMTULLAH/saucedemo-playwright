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
const { test, expect } = require('@playwright/test');
const { login, addToCart, openCart, fillCheckoutInfo, PRODUCTS } = require('./helpers');

test('TC06 - valid checkout shows the order confirmation', async ({ page }) => {
  await login(page);
  await addToCart(page, PRODUCTS.backpack);
  await openCart(page);
  await page.getByTestId('checkout').click();

  await fillCheckoutInfo(page);
  await page.getByTestId('continue').click();
  await expect(page).toHaveURL(/checkout-step-two\.html/);

  await page.getByTestId('finish').click();

  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
});
