// tests/tc11-sort-name.spec.js
/*
  TC11 - Sort the inventory by name, Z to A
  Starting state : Fresh browser, logged in as standard_user, inventory shows 6 products
  Inputs         : Sort option = "Name (Z to A)"
  Steps          : 1. Log in
                   2. Choose "Name (Z to A)" in the sort dropdown
                   3. Read every displayed product name
  Expected result: The full list of product names is in descending alphabetical order
*/
const { test, expect } = require('@playwright/test');
const { login } = require('./helpers');

test('TC11 - name sort Z to A is descending for the full list', async ({ page }) => {
  await login(page);
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);

  await page.getByTestId('product-sort-container').selectOption('za');

  const readNames = async () => page.getByTestId('inventory-item-name').allInnerTexts();
  const isDescending = (list) => list.every((value, i) => i === 0 || list[i - 1] >= value);

  // Poll until the list re-renders in descending order (no fixed sleeps)
  await expect.poll(async () => isDescending(await readNames())).toBe(true);

  const names = await readNames();
  expect(names).toHaveLength(6);
  expect(names).toEqual([...names].sort().reverse());
});
