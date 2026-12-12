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
const { test, expect } = require('./fixtures');
const { PRODUCTS } = require('../utils/testData');

test('TC09 - detail page matches inventory name and price', async ({ page, loggedIn }) => {
  const card = loggedIn.card(PRODUCTS.backpack);
  const listedName = (await card.getByTestId('inventory-item-name').innerText()).trim();
  const listedPrice = (await card.getByTestId('inventory-item-price').innerText()).trim();

  await loggedIn.openProduct(PRODUCTS.backpack);

  await expect(page).toHaveURL(/inventory-item\.html/);
  // Wait for the detail page to replace the list (only one product name left)
  await expect(loggedIn.itemNames).toHaveCount(1);
  await expect(loggedIn.itemNames).toHaveText(listedName);
  await expect(loggedIn.itemPrices).toHaveText(listedPrice);
  await expect(loggedIn.itemNames).toHaveText(PRODUCTS.backpack.name);
});
