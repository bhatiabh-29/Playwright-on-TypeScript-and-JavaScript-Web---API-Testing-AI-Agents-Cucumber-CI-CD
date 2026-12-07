import { test, expect } from "@playwright/test";
import { POManager } from "../pageObjects/POManager";
const testData = JSON.parse(
  JSON.stringify(require("../testData/ClientAppPageObjectTestData.json")),
);
for (const data of testData) {
  test(`Login with new user ${data.productName}`, async ({ page }) => {
    const poManager = new POManager(page);

    const loginPage = poManager.goToLoginPage();
    await loginPage.goToLoginPage();
    await loginPage.validLogin(data.userDetails);

    const dashboard = poManager.goToDashboardPage();
    await dashboard.searchProduct(data.productName);
    await dashboard.goToCart();

    const cartPage = poManager.goToCart();
    await expect(cartPage.productByName(data.productName)).toBeVisible();
    await cartPage.verifyProductAndCheckout(data.productName);

    const checkoutPage = poManager.goToCheckoutPage();
    await checkoutPage.cardDetails(data.card);
    await expect(checkoutPage.ccNum).toHaveValue(data.card.num);
    await expect(checkoutPage.exDate.first()).toHaveValue(data.card.month);
    await expect(checkoutPage.exDate.last()).toHaveValue(data.card.day);
    await expect(checkoutPage.cvvCode).toHaveValue(data.card.code);
    await expect(checkoutPage.nameOnCard).toHaveValue(data.card.name);
    await expect(checkoutPage.emailField).toHaveText(
      data.userDetails.userEmail,
    );
    await checkoutPage.placeOrder();

    const thankyouPage = poManager.orderConfirmation();
    await expect(thankyouPage.heading).toHaveText(/Thankyou for the order/);
    const orderId = await thankyouPage.verifyOrderDeatils();
    await thankyouPage.navigateToOrdersPage();

    const orderPage = poManager.ordersPage();
    await expect(orderPage.rowFor(orderId)).toBeVisible();
    await orderPage.openOrder(orderId);
    await expect(orderPage.orderIdDetails).toContainText(orderId);
  });
}
