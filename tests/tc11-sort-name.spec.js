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
const { test, expect } = require('./fixtures');

test('TC11 - name sort Z to A is descending for the full list', async ({ loggedIn }) => {
  await expect(loggedIn.items).toHaveCount(6);

  await loggedIn.sortBy('za');

  const isDescending = (list) => list.every((value, i) => i === 0 || list[i - 1] >= value);

  // Poll until the list re-renders in descending order (no fixed sleeps)
  await expect.poll(async () => isDescending(await loggedIn.readNames())).toBe(true);

  const names = await loggedIn.readNames();
  expect(names).toHaveLength(6);
  expect(names).toEqual([...names].sort().reverse());
});
