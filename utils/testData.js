// utils/testData.js
// Shared test data. SauceDemo publishes these demo accounts on its login page.

const USERS = {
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

module.exports = { USERS, PRODUCTS, CUSTOMER };
