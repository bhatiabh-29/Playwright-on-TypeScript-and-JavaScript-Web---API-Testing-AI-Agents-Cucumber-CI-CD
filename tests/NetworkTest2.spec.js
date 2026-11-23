const { test, expect } = require("@playwright/test");

test("Mocking the request", async ({ page }) => {
  //Login and navigate to orders and click view orders
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.getByPlaceholder("email@example.com").fill("whoami@gmail.com");
  await page.getByPlaceholder("enter your passsword").fill("Test@123456");
  await page.getByRole("button", { name: "Login" }).click();

  //wait for the page to load completely
  await page.waitForLoadState("networkidle");
  //waiting for the cards to load
  await page.locator(".card-body b").first().waitFor();
  await page.locator("button[routerlink*='myorders']").click();

  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    (route) => {
      route.continue({
        url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6",
      });
    },
  );

  await page.locator("button:has-text('View')").first().click();
  await expect(page.locator("p").last()).toHaveText(
    "You are not authorize to view this order",
  );
});
