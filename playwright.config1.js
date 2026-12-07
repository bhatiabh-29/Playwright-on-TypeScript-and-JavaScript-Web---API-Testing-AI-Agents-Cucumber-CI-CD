// @ts-check
import { defineConfig, devices } from "@playwright/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",
  //!maximum time one test can run for
  timeout: 100 * 1000,
  //!assertions timeout
  expect: {
    timeout: 10000,
  },

  //* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: "html",
  //* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */

  // retry on failure for flaky test
  retries: 2,
  projects: [
    {
      name: "Chrome",
      use: {
        //* Base URL to use in actions like `await page.goto('')`. */
        //! baseURL: 'http://localhost:3000',
        browserName: "chromium",
        headless: false,
        //! Actions timeout
        actionTimeout: 10 * 1000,
        navigationTimeout: 30 * 1000,

        //* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        trace: "retain-on-failure",

        //* collect screenshot shots for every action that it performed *//
        screenshot: "on",
        ...devices["iPhone 15 Pro Max"],
      },
    },
    {
      name: "Safari",
      use: {
        //* Base URL to use in actions like `await page.goto('')`. */
        //! baseURL: 'http://localhost:3000',
        browserName: "webkit",
        headless: true,
        //! Actions timeout
        actionTimeout: 10 * 1000,
        navigationTimeout: 30 * 1000,

        //* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        trace: "retain-on-failure",

        //* collect screenshot shots for every action that it performed *//
        screenshot: "on-first-failure",
      },
    },
  ],
});
