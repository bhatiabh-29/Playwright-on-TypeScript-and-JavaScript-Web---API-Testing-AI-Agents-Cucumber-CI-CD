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
  workers: 10,

  //* Reporter to use. See https://playwright.dev/docs/test-reporters */

  reporter: [["line"], ["allure-playwright"], ["html"]],
  //* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    //* Base URL to use in actions like `await page.goto('')`. */
    //! baseURL: 'http://localhost:3000',
    browserName: "chromium",
    headless: true,
    //! Actions timeout
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,

    //* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "retain-on-failure",

    //* collect screenshot shots for every action that it performed *//
    screenshot: "on",
  },
});
