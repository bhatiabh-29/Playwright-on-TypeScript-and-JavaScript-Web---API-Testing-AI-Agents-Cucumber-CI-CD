const testData = JSON.parse(
  JSON.stringify(require("../testData/ClientAppPageObjectTestData.json")),
);
class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutBtn = page.locator("text=Checkout");
  }

  productByName(productName) {
    return this.page.locator("h3").filter({ hasText: productName });
  }
  async verifyProductAndCheckout(productName) {
    await this.checkoutBtn.click();
  }
}
module.exports = { CartPage };
