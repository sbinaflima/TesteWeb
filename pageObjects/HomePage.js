class HomePage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://www.demoblaze.com/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async selectProductByName(name) {
    await this.page.locator(`.card-title >> text="${name}"`).click();
  }
}

module.exports = { HomePage };
