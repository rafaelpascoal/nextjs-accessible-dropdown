import { PlaywrightTestConfig } from "@playwright/test"

const config: PlaywrightTestConfig = {
  // The test directory
  testDir: "./src/tests",
  // The test file pattern
  testMatch: /.*\.test\.ts/,
  // The test environment
  use: {
    // Base URL to use in actions like `await page.goto('/')`.
    baseURL: "http://localhost:3000",
    // Run tests in headless mode
    headless: true,
  },
}

export default config