const { expect } = require("@playwright/test");

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.cvvCode = page.locator(".field.small input").first();
    this.emailField = page.locator(".user__name [type='text']").first();

    this.nameOnCard = page
      .locator(".field")
      .filter({ hasText: "Name on Card" })
      .locator("input");

    this.ccNum = page
      .locator(".field")
      .filter({ hasText: "Credit Card Number " })
      .locator("input");
    //const ccNum = page.locator("div.row:has-text('Credit Card Number ') input");
    this.exDate = page.locator("select.input.ddl");

    this.country = page.locator("[placeholder='Select Country']");
    this.options = page.locator(".ta-results");
    this.submit = page.locator(".action__submit");
  }
  async cardDetails({ num, month, day, code, name }) {
    await this.ccNum.clear();
    await this.ccNum.fill(num);
    await this.exDate.first().selectOption(month);
    await this.exDate.last().selectOption(day);
    await this.cvvCode.fill(code);
    await this.nameOnCard.fill(name);
  }

  async placeOrder() {
    await this.country.pressSequentially("ind", { delay: 100 });
    await this.options.waitFor();
    const optionCount = await this.options.locator("button").count();
    for (let i = 0; i <= optionCount; i++) {
      const text = await this.options.locator("button").nth(i).textContent();
      if (text === " India") {
        await this.options.locator("button").nth(i).click();
        break;
      }
    }
    this.submit.click();
  }
}

module.exports = { CheckoutPage };
