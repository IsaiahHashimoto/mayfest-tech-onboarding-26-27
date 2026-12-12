import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3472";
export default defineConfig({
  testDir: "./e2e",
  use: { baseURL, trace: "retain-on-failure" },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3472",
    url: baseURL + "/demo",
    reuseExistingServer: false,
  },
});
