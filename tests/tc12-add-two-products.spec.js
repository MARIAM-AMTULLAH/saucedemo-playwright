// tests/tc12-add-two-products.spec.js
/*
  TC12 - Add two distinct products and open the cart
  Starting state : Fresh browser, logged in as standard_user, cart empty
  Inputs         : Products = "Sauce Labs Backpack", "Sauce Labs Bike Light"
  Steps          : 1. Log in
                   2. Add both products
                   3. Open the cart
  Expected result: The badge shows two and both selected names appear in the cart
*/
const { test, expect } = require('@playwright/test');
const { login, addToCart, openCart, PRODUCTS } = require('./helpers');

test('TC12 - two products: badge shows 2 and both are in the cart', async ({ page }) => {
  await login(page);
  await addToCart(page, PRODUCTS.backpack);
  await addToCart(page, PRODUCTS.bikeLight);

  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

  await openCart(page);
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(2);

  const names = await page.getByTestId('inventory-item-name').allInnerTexts();
  expect([...names].sort()).toEqual([PRODUCTS.backpack.name, PRODUCTS.bikeLight.name].sort());
});
