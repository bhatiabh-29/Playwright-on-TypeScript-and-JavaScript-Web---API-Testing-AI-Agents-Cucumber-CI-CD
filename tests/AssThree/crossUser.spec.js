const { test, expect, request } = require("@playwright/test");
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";
const yahooEmail = "taccount0101@yahoo.com";
const yahooPassword = "Pass@123456";
const gmailEmail = "whoami@gmail.com";
const gmailPassword = "Test@123456";
let response;
let eventId;
let yahooBookingId;

async function loginToken(request, email, password) {
  response = await request.post(`${API_URL}/auth/login`, {
    data: {
      email,
      password,
    },
  });
  expect(response.status()).toBe(200);
  const respnseJson = await response.json();
  const token = respnseJson.token;
  return token;
}

test("Step1: Login as Yahoo user via API ", async ({ request }) => {
  const yahooToken = await loginToken(request, yahooEmail, yahooPassword);
  expect(response.ok()).toBeTruthy();
});

test("Step2: Fetch events via API to get a valid event ID", async ({
  request,
}) => {
  const yahooToken = await loginToken(request, yahooEmail, yahooPassword);
  const eventsresponse = await request.get(`${API_URL}/events`, {
    headers: {
      Authorization: `Bearer ${yahooToken}`,
    },
  });
  expect(eventsresponse.ok()).toBeTruthy();
  const eventsJson = await eventsresponse.json();
  eventId = eventsJson.data[0].id;
});

test("Step3: Create a booking via API as Yahoo user", async ({ request }) => {
  const yahooToken = await loginToken(request, yahooEmail, yahooPassword);
  const bookingresponse = await request.post(`${API_URL}/bookings`, {
    headers: {
      Authorization: `Bearer ${yahooToken}`,
    },
    data: {
      eventId,
      customerName: "Yahoo User",
      customerEmail: yahooEmail,
      customerPhone: "9876543210",
      quantity: 5,
    },
  });
  if (!bookingresponse.ok()) {
    console.log("eventId:", eventId);
    console.log("status:", bookingresponse.status());
    console.log("body:", await bookingresponse.text());
  }
  expect(bookingresponse.ok()).toBeTruthy();
  const bookingJson = await bookingresponse.json();
  yahooBookingId = bookingJson.data.id;
  console.log(yahooBookingId);
});

async function loginAs(page, userEmail, password) {
  await page.goto(`${BASE_URL}`);
  await page.getByPlaceholder("you@email.com").fill(gmailEmail);
  await page.getByPlaceholder("••••••").fill(gmailPassword);
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.waitForLoadState("networkidle");
}

test("Step4: Login as Gmail user via browser UI", async ({ page }) => {
  await loginAs(page, gmailEmail, gmailPassword);
  await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, {
    waitUntil: "networkidle",
  });
  await expect(page.getByText("Access Denied")).toBeVisible();
  await expect(
    page.getByText("You are not authorized to view this booking"),
  ).toBeVisible();
});
