// tests/tc04-remove-from-cart.spec.js
/*
  TC04 - Add a product, then remove it
  Starting state : Fresh browser, logged in as standard_user, cart empty
  Inputs         : Product = "Sauce Labs Backpack"
  Steps          : 1. Log in
                   2. Add Sauce Labs Backpack
                   3. Open the cart
                   4. Click Remove on the backpack
  Expected result: The named product disappears and the cart is empty
*/
const { test, expect } = require('@playwright/test');
const { login, addToCart, openCart, PRODUCTS } = require('./helpers');

test('TC04 - removed product disappears and the cart is empty', async ({ page }) => {
  await login(page);
  await addToCart(page, PRODUCTS.backpack);
  await openCart(page);

  // Precondition: the product is really in the cart before we remove it
  await expect(page.getByTestId('inventory-item-name')).toHaveCount(1);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(PRODUCTS.backpack.name);

  await page.getByTestId(`remove-${PRODUCTS.backpack.id}`).click();

  await expect(page.getByText(PRODUCTS.backpack.name)).toHaveCount(0);
  await expect(page.getByTestId('inventory-item')).toHaveCount(0);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
});
