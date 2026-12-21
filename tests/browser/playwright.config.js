// Browser tests: the guide in Chromium and WebKit (the owner browses in
// Safari) at desktop width, plus a 390 px phone project in both engines that
// runs only the tests tagged @layout. The site is served as plain files,
// exactly as GitHub Pages serves it.
import { defineConfig } from "@playwright/test";

const engines = ["chromium", "webkit"];
const port = process.env.PORT ?? 8812;

export default defineConfig({
  testDir: "./specs",
  fullyParallel: true,
  // WebKit starves under many parallel browsers; CI runners have two cores anyway
  workers: process.env.CI ? 2 : 3,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
    // Smooth scrolling would make "is it in view yet" a race.
    reducedMotion: "reduce",
  },
  projects: engines.flatMap((browserName) => [
    { name: `${browserName}-desktop`, use: { browserName, viewport: { width: 1440, height: 1000 } } },
    {
      name: `${browserName}-phone`,
      use: { browserName, viewport: { width: 390, height: 844 }, hasTouch: true },
      grep: /@layout/,
    },
  ]),
  webServer: {
    command: "node serve.mjs",
    url: `http://127.0.0.1:${port}/index.html`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(port) },
  },
});
