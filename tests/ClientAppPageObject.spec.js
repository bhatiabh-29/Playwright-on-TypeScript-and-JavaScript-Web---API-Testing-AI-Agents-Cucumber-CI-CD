import { test, expect } from "@playwright/test";
import { POManager } from "../pageObjects/POManager";

test("Login with new user", async ({ page }) => {
  const productName = "iphone 13 pro";
  const userDetails = {
    userEmail: "whoami@gmail.com",
    userPassword: "Test@123456",
  };

  const card = {
    num: "0000 0000 0000 0000",
    month: "05",
    day: "31",
    code: "123",
    name: "John Doe",
  };
  const poManager = new POManager(page);

  const loginPage = poManager.goToLoginPage();
  await loginPage.goToLoginPage();
  await loginPage.validLogin(userDetails);

  const dashboard = poManager.goToDashboardPage();
  await dashboard.searchProduct(productName);
  await dashboard.goToCart();

  const cartPage = poManager.goToCart();
  await expect(cartPage.product).toBeVisible();
  await expect(cartPage.product).toBeTruthy();
  await cartPage.verifyProductAndCheckout(productName);

  const checkoutPage = poManager.goToCheckoutPage();
  await checkoutPage.cardDetails(card);
  await expect(checkoutPage.ccNum).toHaveValue(card.num);
  await expect(checkoutPage.exDate.first()).toHaveValue(card.month);
  await expect(checkoutPage.exDate.last()).toHaveValue(card.day);
  await expect(checkoutPage.cvvCode).toHaveValue(card.code);
  await expect(checkoutPage.nameOnCard).toHaveValue(card.name);
  await expect(page.locator(".user__name [type='text']").first()).toHaveText(
    "whoami@gmail.com",
  );
  await checkoutPage.placeOrder();

  const thankyouPage = poManager.orderConfirmation();
  await expect(thankyouPage.heading).toHaveText(" Thankyou for the order. ");
  const orderId = await thankyouPage.verifyOrderDeatils();
  await thankyouPage.navigateToOrdersPage();

  const orderPage = poManager.ordersPage();
  await expect(orderPage.rowFor(orderId)).toBeVisible();
  await orderPage.openOrder(orderId);
  await expect(orderPage.orderIdDetails).toContainText(orderId);
});
