// tests/tc10-sort-price.spec.js
/*
  TC10 - Sort the inventory by price, low to high
  Starting state : Fresh browser, logged in as standard_user, inventory shows 6 products
  Inputs         : Sort option = "Price (low to high)"
  Steps          : 1. Log in
                   2. Choose "Price (low to high)" in the sort dropdown
                   3. Read every displayed price
  Expected result: The displayed prices are in ascending numeric order across the full list
*/
const { test, expect } = require('@playwright/test');
const { login, toCents } = require('./helpers');

test('TC10 - price sort low to high is ascending for the full list', async ({ page }) => {
  await login(page);
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);

  await page.getByTestId('product-sort-container').selectOption('lohi');

  const readPrices = async () => {
    const texts = await page.getByTestId('inventory-item-price').allInnerTexts();
    return texts.map(toCents);
  };
  const isAscending = (list) => list.every((value, i) => i === 0 || list[i - 1] <= value);

  // Poll until the list re-renders in ascending order (no fixed sleeps)
  await expect.poll(async () => isAscending(await readPrices())).toBe(true);

  const prices = await readPrices();
  expect(prices).toHaveLength(6);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
