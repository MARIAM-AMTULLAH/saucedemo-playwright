// tests/tc13-continue-shopping.spec.js
/*
  TC13 - Add a product, open the cart, then select Continue Shopping
  Starting state : Fresh browser, logged in as standard_user, cart empty
  Inputs         : Product = "Sauce Labs Backpack"
  Steps          : 1. Log in and add the backpack
                   2. Open the cart
                   3. Click Continue Shopping
                   4. Open the cart again
  Expected result: The inventory reopens and the selected product is still in the cart on return
*/
const { test, expect } = require('@playwright/test');
const { login, addToCart, openCart, PRODUCTS } = require('./helpers');

test('TC13 - Continue Shopping returns to inventory and keeps the cart item', async ({ page }) => {
  await login(page);
  await addToCart(page, PRODUCTS.backpack);
  await openCart(page);
  await expect(page).toHaveURL(/cart\.html/);

  await page.getByTestId('continue-shopping').click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('inventory-container')).toBeVisible();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await expect(page.getByTestId(`remove-${PRODUCTS.backpack.id}`)).toBeVisible();

  // The product is still in the cart on return
  await openCart(page);
  await expect(page.getByTestId('inventory-item-name')).toHaveCount(1);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(PRODUCTS.backpack.name);
});
