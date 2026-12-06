class OrdersPage {
  constructor(page) {
    this.page = page;
    this.rows = page.locator("tbody tr");
    this.orderIdDetails = page.locator(".col-text");
  }

  rowFor(orderId) {
    return this.rows.filter({ hasText: orderId });
  }

  async openOrder(orderId) {
    await this.rowFor(orderId).locator("button").first().click();
  }
}

module.exports = { OrdersPage };
