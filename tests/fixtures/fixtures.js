const { test: base } = require("@playwright/test");
const { request } = require("@playwright/test");
const { APIUtils } = require("../Utils/APIUtils");
const loginPayload = {
  userEmail: "whoami@gmail.com",
  userPassword: "Test@123456",
};
const orderPayLoad = {
  orders: [
    {
      country: "Cuba",
      productOrderedId: "6960eae1c941646b7a8b3ed3",
    },
  ],
};
let response;

exports.customeLogin = base.test.extend({
  authenticationPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("whoami@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Test@123456");
    await page.getByRole("button", { name: "Login" }).click();

    //wait for the page to load completely
    await page.waitForLoadState("networkidle");
    await use(page);
  },

  createOrder: async ({}, use) => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayLoad);
    await use(response);
  },
});
