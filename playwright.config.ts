import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  workers: 1,
  use: {
    baseURL: process.env.BOOKING_TEST_URL ?? "http://127.0.0.1:3128",
    channel: process.env.PLAYWRIGHT_CHROME_CHANNEL,
    screenshot: "only-on-failure",
  },
});
