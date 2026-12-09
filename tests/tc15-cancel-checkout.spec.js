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
const { test, expect } = require('@playwright/test');
const { login, addToCart, openCart, PRODUCTS } = require('./helpers');

test('TC15 - cancelling checkout returns to the cart with the item', async ({ page }) => {
  await login(page);
  await addToCart(page, PRODUCTS.backpack);
  await openCart(page);
  await page.getByTestId('checkout').click();
  await expect(page).toHaveURL(/checkout-step-one\.html/);

  await page.getByTestId('cancel').click();

  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(PRODUCTS.backpack.name);
  await expect(page.getByTestId('inventory-item')).toHaveCount(1);
});
