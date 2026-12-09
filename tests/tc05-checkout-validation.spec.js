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
const { test, expect } = require('@playwright/test');
const { login, addToCart, openCart, fillCheckoutInfo, CUSTOMER, PRODUCTS } = require('./helpers');

test('TC05 - missing first name shows validation and blocks checkout', async ({ page }) => {
  await login(page);
  await addToCart(page, PRODUCTS.backpack);
  await openCart(page);
  await page.getByTestId('checkout').click();
  await expect(page).toHaveURL(/checkout-step-one\.html/);

  await fillCheckoutInfo(page, { ...CUSTOMER, firstName: '' });
  await page.getByTestId('continue').click();

  await expect(page.getByTestId('error')).toBeVisible();
  await expect(page.getByTestId('error')).toContainText('First Name is required');

  // Checkout did not advance
  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await expect(page).not.toHaveURL(/checkout-step-two\.html/);
});
