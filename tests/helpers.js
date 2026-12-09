// tests/helpers.js
// Shared data and small helper functions used by many tests.

const BASE_USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
};

// Products used across tests (names exactly as shown on the site)
const PRODUCTS = {
  backpack: { name: 'Sauce Labs Backpack', id: 'sauce-labs-backpack' },
  bikeLight: { name: 'Sauce Labs Bike Light', id: 'sauce-labs-bike-light' },
  onesie: { name: 'Sauce Labs Onesie', id: 'sauce-labs-onesie' },
};

// Valid sample customer details for checkout
const CUSTOMER = { firstName: 'Ayesha', lastName: 'Khan', postalCode: '54000' };

// Opens the login page and signs in with the given user.
async function login(page, user = BASE_USERS.standard) {
  await page.goto('/');
  await page.getByTestId('username').fill(user.username);
  await page.getByTestId('password').fill(user.password);
  await page.getByTestId('login-button').click();
}

// Clicks "Add to cart" for a product, using its id.
async function addToCart(page, product) {
  await page.getByTestId(`add-to-cart-${product.id}`).click();
}

// Opens the cart page using the cart icon.
async function openCart(page) {
  await page.getByTestId('shopping-cart-link').click();
  // Wait until the cart page is really rendered (not just the URL change)
  await page.locator('.cart_list').waitFor({ state: 'visible' });
}

// Returns the inventory card (one product tile) for a product name.
function inventoryCard(page, product) {
  return page.getByTestId('inventory-item').filter({ hasText: product.name });
}

// Fills the checkout information form. Pass overrides to omit/replace a field.
async function fillCheckoutInfo(page, details = CUSTOMER) {
  await page.getByTestId('firstName').fill(details.firstName);
  await page.getByTestId('lastName').fill(details.lastName);
  await page.getByTestId('postalCode').fill(details.postalCode);
}

// "$29.99" or "Item total: $39.98" -> 2999 / 3998 (integer cents, avoids float errors)
function toCents(text) {
  const match = text.match(/\$\s*([\d,]+\.\d{2})/);
  if (!match) throw new Error(`No price found in text: "${text}"`);
  return Math.round(parseFloat(match[1].replace(/,/g, '')) * 100);
}

module.exports = {
  BASE_USERS,
  PRODUCTS,
  CUSTOMER,
  login,
  addToCart,
  openCart,
  inventoryCard,
  fillCheckoutInfo,
  toCents,
};
