import { test, expect, request } from "@playwright/test";
const { APIUtils } = require("./Utils/APIUtils");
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
const fakeresponse = { data: [], message: "No Orders" };
let response;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const apiUtils = new APIUtils(apiContext, loginPayload);
  response = await apiUtils.createOrder(orderPayLoad);
});

test("Place and order ", async ({ page }) => {
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, response.logintoken);

  await page.goto("https://rahulshettyacademy.com/client/");
 //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end
  page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async (route) => {
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(fakeresponse);
      route.fulfill({ response, body });
    },
  );

  await page.locator('button[routerlink="/dashboard/myorders"]').click();
  await page.waitForResponse(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
  );
  console.log(await page.locator(".mt-4").textContent());
});
