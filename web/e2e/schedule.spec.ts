import { test, expect } from "@playwright/test";
import shows from "../schedule.json";

test("filter by stage, open an artist and return to the filtered schedule", async ({ page }) => {
  await page.goto("/demo");
  const sets = page.getByRole("list", { name: "Festival sets" }).getByRole("link");
  await expect(sets).toHaveText(shows.map(s => s.artist));
  const stage = page.getByLabel("Stage", { exact: true });
  await stage.selectOption("North Tent");
  await page.getByRole("button", { name: "Show sets" }).click();
  await expect(sets).toHaveText(shows.filter(s => s.stage === "North Tent").map(s => s.artist));
  await page.locator('a[href="/event/paper"]').click();
  await expect(page.getByRole("heading", { name: "Paper Moons" })).toBeVisible();
  await expect(page.getByText("North Tent · 14:30")).toBeVisible();
  await page.goBack();
  await expect(stage).toHaveValue("North Tent");
});

test("an unknown stage can be reset on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/demo?stage=Unknown");
  await expect(page.getByRole("status").filter({ hasText: "No sets" })).toBeVisible();
  await page.getByRole("link", { name: "See all stages" }).click();
  await expect(page.getByRole("listitem")).toHaveCount(shows.length);
});
