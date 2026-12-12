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
const { test, expect } = require('./fixtures');
const { PRODUCTS } = require('../utils/testData');

test('TC12 - two products: badge shows 2 and both are in the cart', async ({ page, loggedIn, cartPage }) => {
  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.addToCart(PRODUCTS.bikeLight);

  await expect(loggedIn.cartBadge).toHaveText('2');

  await loggedIn.openCart();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(cartPage.items).toHaveCount(2);

  const names = await cartPage.itemNames.allInnerTexts();
  expect([...names].sort()).toEqual([PRODUCTS.backpack.name, PRODUCTS.bikeLight.name].sort());
});
