// pages/CheckoutPage.js
// Page object for the three checkout steps:
//   checkout-step-one.html (customer info) -> checkout-step-two.html (overview)
//   -> checkout-complete.html (confirmation)
const { toCents } = require('../utils/price');

class CheckoutPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    // Step one: customer information
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.error = page.getByTestId('error');

    // Step two: overview
    this.items = page.getByTestId('inventory-item');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');

    // Complete
    this.completeHeader = page.getByTestId('complete-header');
  }

  // Fills the customer form. Pass overrides to omit or replace a field.
  async fillInfo(details) {
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.postalCode.fill(details.postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  // Subtotal, tax and total from the overview page, in integer cents.
  async readTotals() {
    return {
      subtotal: toCents(await this.subtotalLabel.innerText()),
      tax: toCents(await this.taxLabel.innerText()),
      total: toCents(await this.totalLabel.innerText()),
    };
  }
}

module.exports = { CheckoutPage };
