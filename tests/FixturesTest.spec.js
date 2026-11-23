const { expect } = require("@playwright/test");
const { customeLogin } = require("./fixtures/fixtures");

customeLogin(
  "Fixtures Demo Test",
  async ({ authenticationPage, createOrder }) => {
    //login, create order and verify on the order history page
    await authenticationPage.goto("https://rahulshettyacademy.com/client/");
    await authenticationPage.locator("button[routerlink*='myorders']").click();
    await authenticationPage.locator("tbody").waitFor();
    await expect(
      authenticationPage.getByText(createOrder.orderId),
    ).toBeVisible();

    console.log(createOrder.orderId);
  },
);
