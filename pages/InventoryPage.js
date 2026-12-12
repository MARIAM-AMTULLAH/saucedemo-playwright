// pages/InventoryPage.js
// Page object for the product list (inventory.html), the product detail page
// (inventory-item.html, which reuses the same data-test ids) and the header
// shared by logged-in pages (cart icon, badge, burger menu).
const { toCents } = require('../utils/price');

class InventoryPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.container = page.getByTestId('inventory-container');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.sortSelect = page.getByTestId('product-sort-container');

    // Header
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
  }

  // One product tile in the list, found by product name.
  card(product) {
    return this.items.filter({ hasText: product.name });
  }

  addButton(product) {
    return this.page.getByTestId(`add-to-cart-${product.id}`);
  }

  removeButton(product) {
    return this.page.getByTestId(`remove-${product.id}`);
  }

  async addToCart(product) {
    await this.addButton(product).click();
  }

  // Price shown on a product tile, in integer cents.
  async priceOf(product) {
    return toCents(await this.card(product).getByTestId('inventory-item-price').innerText());
  }

  async openProduct(product) {
    await this.card(product).getByTestId('inventory-item-name').click();
  }

  // value: 'az' | 'za' | 'lohi' | 'hilo'
  async sortBy(value) {
    await this.sortSelect.selectOption(value);
  }

  async readPrices() {
    return (await this.itemPrices.allInnerTexts()).map(toCents);
  }

  async readNames() {
    return this.itemNames.allInnerTexts();
  }

  // Opens the cart and waits until the cart list is really rendered.
  async openCart() {
    await this.cartLink.click();
    await this.page.locator('.cart_list').waitFor({ state: 'visible' });
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = { InventoryPage };
