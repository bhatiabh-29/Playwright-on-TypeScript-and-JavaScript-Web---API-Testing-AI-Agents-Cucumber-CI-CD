class CartPage {
  constructor(page) {
    this.page = page;
    this.product = page.locator('h3:has-text("iphone 13 pro")');
    this.checkoutBtn = page.locator("text=Checkout");
  }

  async verifyProductAndCheckout(productName) {
    await this.checkoutBtn.click();
  }
}
module.exports = { CartPage };
