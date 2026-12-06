class DassboardPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator(".card-body");
    this.cards = page.locator(".card-body b");
    this.cart = page.locator('[routerlink="/dashboard/cart"]');
  }

  async searchProduct(productName) {
    await this.cards.first().waitFor();
    const titles = await this.cards.allTextContents();
    console.log(titles);

    const count = await this.products.count();
    for (let i = 0; i < count; ++i) {
      if (
        (await this.products.nth(i).locator("b").textContent()) === productName
      ) {
        await this.products.nth(i).locator('text=" Add To Cart"').click();
        break;
      }
    }
  }
  async goToCart() {
    await this.cart.click();
    await this.page.locator("div li").first().waitFor();
  }
}

module.exports = { DassboardPage };
