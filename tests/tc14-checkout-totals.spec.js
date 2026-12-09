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
const { test, expect } = require('@playwright/test');
const {
  login, addToCart, openCart, inventoryCard, fillCheckoutInfo, toCents, PRODUCTS,
} = require('./helpers');

test('TC14 - overview subtotal and total are calculated correctly', async ({ page }) => {
  await login(page);

  // Prices as shown in the inventory listing
  const priceOf = async (product) =>
    toCents(await inventoryCard(page, product).getByTestId('inventory-item-price').innerText());
  const backpackPrice = await priceOf(PRODUCTS.backpack);
  const bikeLightPrice = await priceOf(PRODUCTS.bikeLight);

  await addToCart(page, PRODUCTS.backpack);
  await addToCart(page, PRODUCTS.bikeLight);
  await openCart(page);
  await page.getByTestId('checkout').click();
  await fillCheckoutInfo(page);
  await page.getByTestId('continue').click();

  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(2);

  const subtotal = toCents(await page.getByTestId('subtotal-label').innerText());
  const tax = toCents(await page.getByTestId('tax-label').innerText());
  const total = toCents(await page.getByTestId('total-label').innerText());

  expect(subtotal).toBe(backpackPrice + bikeLightPrice);
  expect(total).toBe(subtotal + tax);
});
