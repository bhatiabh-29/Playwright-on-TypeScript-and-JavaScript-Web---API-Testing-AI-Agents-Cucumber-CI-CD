const { test: base, request, expect } = require("@playwright/test");

const gmailEmail = "whoami@gmail.com";
const gmailPassword = "Test@123456";
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";
const event = {
  title: "Tech Summit 2026",
  description: "A premier technology conference.",
  category: "Conference",
  venue: "Bangalore International Centre",
  city: "Bangalore",
  eventDate: "2026-12-15T09:00:00.000Z",
  price: 1500,
  totalSeats: 500,
  imageUrl: "https://example.com/banner.jpg",
};

exports.customFixture = base.extend({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(`${BASE_URL}`);
    await page.getByPlaceholder("you@email.com").fill(gmailEmail);
    await page.getByPlaceholder("••••••").fill(gmailPassword);
    await page.getByRole("button", { name: "Sign In" }).click();
    await page.waitForLoadState("networkidle");
    await expect(page.locator("[data-testid='nav-events']")).toBeVisible();
    await use(page);
  },

  createEvent: async ({ request }, use) => {
    const loginResponse = await request.post(`${API_URL}/auth/login`, {
      data: {
        email: gmailEmail,
        password: gmailPassword,
      },
    });

    const loginToken = (await loginResponse.json()).token;
    const headers = { Authorization: `Bearer ${loginToken}` };

    const newEventResponse = await request.post(`${API_URL}/events`, {
      headers: headers,
      data: event,
    });
    const responseJson = await newEventResponse.json();
    const eventId = responseJson.data.id;
    console.log(eventId);

    await use({ id: responseJson.data.id, title: responseJson.data.title });
  },
});
