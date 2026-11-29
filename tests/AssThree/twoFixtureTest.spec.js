const { expect } = require("@playwright/test");
const { customFixture } = require("../AssThree/fixture");

customFixture(
  "event created via API is visible on the events page",
  async ({ authenticatedPage, createEvent }) => {
    await authenticatedPage.goto(
      "https://eventhub.rahulshettyacademy.com/events",
    );
    await expect(authenticatedPage.getByText(createEvent.title)).toBeVisible();
  },
);
