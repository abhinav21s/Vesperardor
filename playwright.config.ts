import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  timeout: 150000,
  expect: { timeout: 15000 },
  use: {
    baseURL: "http://127.0.0.1:4182",
    viewport: { width: 900, height: 540 },
    channel: process.env.PLAYWRIGHT_CHANNEL || "msedge",
    hasTouch: true,
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4182 --strictPort",
    url: "http://127.0.0.1:4182",
  },
});
