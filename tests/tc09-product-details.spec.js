// tests/tc09-product-details.spec.js
/*
  TC09 - Open a named product from the inventory
  Starting state : Fresh browser, logged in as standard_user, on the inventory page
  Inputs         : Product = "Sauce Labs Backpack"
  Steps          : 1. Log in
                   2. Read the product's name and price from the inventory list
                   3. Click the product name
  Expected result: The detail page shows the same name and price as the inventory listing
*/
const { test, expect } = require('@playwright/test');
const { login, inventoryCard, PRODUCTS } = require('./helpers');

test('TC09 - detail page matches inventory name and price', async ({ page }) => {
  await login(page);

  const card = inventoryCard(page, PRODUCTS.backpack);
  const listedName = (await card.getByTestId('inventory-item-name').innerText()).trim();
  const listedPrice = (await card.getByTestId('inventory-item-price').innerText()).trim();

  await card.getByTestId('inventory-item-name').click();

  await expect(page).toHaveURL(/inventory-item\.html/);
  // Wait for the detail page to replace the list (only one product name left)
  await expect(page.getByTestId('inventory-item-name')).toHaveCount(1);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(listedName);
  await expect(page.getByTestId('inventory-item-price')).toHaveText(listedPrice);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(PRODUCTS.backpack.name);
});
