class ProductPage {
  constructor(page) {
    this.page = page;
  }

  async getProductName() {
    return (await this.page.locator('.name').textContent()).trim();
  }

  async getProductPrice() {
    const priceText = (await this.page.locator('.price-container').textContent()).trim();
    const match = priceText.match(/\d+/);
    return match ? match[0] : '';
  }

  async addToCart() {
    await this.page.getByText('Add to cart').click();
    const dialog = await this.page.waitForEvent('dialog');
    await dialog.accept();
  }
}

module.exports = { ProductPage };
