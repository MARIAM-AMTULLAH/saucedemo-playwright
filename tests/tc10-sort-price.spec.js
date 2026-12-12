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
const { test, expect } = require('./fixtures');

test('TC10 - price sort low to high is ascending for the full list', async ({ loggedIn }) => {
  await expect(loggedIn.items).toHaveCount(6);

  await loggedIn.sortBy('lohi');

  const isAscending = (list) => list.every((value, i) => i === 0 || list[i - 1] <= value);

  // Poll until the list re-renders in ascending order (no fixed sleeps)
  await expect.poll(async () => isAscending(await loggedIn.readPrices())).toBe(true);

  const prices = await loggedIn.readPrices();
  expect(prices).toHaveLength(6);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
