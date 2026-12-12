// tests/tc14-checkout-totals.spec.js
/*
  TC14 - Reach the checkout overview with two different products
  Starting state : Fresh browser, logged in as standard_user, cart empty
  Inputs         : Products = "Sauce Labs Backpack", "Sauce Labs Bike Light";
                   customer = Ayesha Khan, 54000
  Steps          : 1. Log in and read both prices from the inventory list
                   2. Add both products and open the cart
                   3. Click Checkout, fill valid details, click Continue
  Expected result: Item subtotal equals the sum of the two prices.
                   Total equals subtotal plus the displayed tax.
*/
const { test, expect } = require('./fixtures');
const { CUSTOMER, PRODUCTS } = require('../utils/testData');

test('TC14 - overview subtotal and total are calculated correctly', async ({ page, loggedIn, cartPage, checkoutPage }) => {
  // Prices as shown in the inventory listing
  const backpackPrice = await loggedIn.priceOf(PRODUCTS.backpack);
  const bikeLightPrice = await loggedIn.priceOf(PRODUCTS.bikeLight);

  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.addToCart(PRODUCTS.bikeLight);
  await loggedIn.openCart();
  await cartPage.checkout();
  await checkoutPage.fillInfo(CUSTOMER);
  await checkoutPage.continue();

  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await expect(checkoutPage.items).toHaveCount(2);

  const { subtotal, tax, total } = await checkoutPage.readTotals();

  expect(subtotal).toBe(backpackPrice + bikeLightPrice);
  expect(total).toBe(subtotal + tax);
});
