// tests/tc03-add-to-cart.spec.js
/*
  TC03 - Add a named product and open the cart
  Starting state : Fresh browser, logged in as standard_user, cart empty
  Inputs         : Product = "Sauce Labs Backpack"
  Steps          : 1. Log in
                   2. Click "Add to cart" on Sauce Labs Backpack
                   3. Click the cart icon
  Expected result: The cart contains that product and shows quantity one
*/
const { test, expect } = require('@playwright/test');
const { login, addToCart, openCart, PRODUCTS } = require('./helpers');

test('TC03 - added product appears in the cart with quantity 1', async ({ page }) => {
  await login(page);
  await addToCart(page, PRODUCTS.backpack);
  await openCart(page);

  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(1);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(PRODUCTS.backpack.name);
  await expect(page.getByTestId('item-quantity')).toHaveText('1');
});
