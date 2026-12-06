class ThankyouPage {
  constructor(page) {
    this.page = page;
    this.orders = page.locator(
      '.em-spacer-1 [routerlink="/dashboard/myorders"]',
    );
    this.heading = page.locator(".hero-primary");
    this.orderIdLable = page.locator(".em-spacer-1 .ng-star-inserted");
  }

  async verifyOrderDeatils() {
    const text = await this.orderIdLable.textContent();
    return text.replace(/\|/g, "").trim();
  }

  async navigateToOrdersPage() {
    await this.orders.click();
    await this.page.locator("tbody").waitFor();
  }
}

module.exports = { ThankyouPage };
