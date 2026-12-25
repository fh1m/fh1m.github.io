import { defineConfig, devices } from "@playwright/test";

/** The live site in Firefox and in WebKit, which is what Safari runs. Chromium has its own, much longer, tests. */
export default defineConfig({
  testDir: ".", outputDir: "../test-results", timeout: 25 * 60_000, workers: 1, reporter: [["list"]],
  use: { baseURL: process.env.SITE ?? "https://fh1m.me", ignoreHTTPSErrors: false },
  projects: [
    { name: "firefox", use: { ...devices["Desktop Firefox"], viewport: { width: 1366, height: 768 } } },
    { name: "webkit", use: { ...devices["Desktop Safari"], viewport: { width: 1366, height: 768 } } },
  ],
});
