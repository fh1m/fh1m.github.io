import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  timeout: 120_000,
  retries: process.env.CI ? 2 : 0, // CI draws the 3D in software
  workers: 2, // each page draws 3D in software; six at once starve each other and time out
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: "http://127.0.0.1:4322", ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 },
    // The test computer has no graphics card, so it would get the film. Most tests are about the real machine; the ones about the film clear this.
    storageState: { cookies: [], origins: [{ origin: "http://127.0.0.1:4322", localStorage: [{ name: "chip", value: "full" }] }] } },
  webServer: { command: "node scripts/serve-out.mjs 4322", url: "http://127.0.0.1:4322", reuseExistingServer: false, timeout: 30_000 },
});
