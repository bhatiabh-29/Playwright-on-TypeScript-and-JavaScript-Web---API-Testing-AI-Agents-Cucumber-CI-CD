import { LoginPage } from "./loginPage";
import { DassboardPage } from "./dassboardPage";
import { CartPage } from "./cartPage";
import { CheckoutPage } from "./CheckoutPage";
import { ThankyouPage } from "./ThankyouPage";
import { OrdersPage } from "./orderPage";

class POManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboard = new DassboardPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
    this.thankyouPage = new ThankyouPage(this.page);
    this.orderPage = new OrdersPage(this.page);
  }

  goToLoginPage() {
    return this.loginPage;
  }
  goToDashboardPage() {
    return this.dashboard;
  }
  goToCart() {
    return this.cartPage;
  }
  goToCheckoutPage() {
    return this.checkoutPage;
  }

  orderConfirmation() {
    return this.thankyouPage;
  }
  ordersPage() {
    return this.orderPage;
  }
}

module.exports = { POManager };
