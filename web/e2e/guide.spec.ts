import { test, expect } from "@playwright/test";

test("a student can return to the introduction and get feedback on a test", async ({ page }) => {
  await page.goto("/instructions/getting-started/prereqs");
  await page.getByRole("link", { name: "Mayfest Learning App" }).click();
  await expect(page).toHaveURL(/getting-started\/introduction$/);
  await page.getByRole("navigation").getByRole("link", { name: "Autograder" }).click();
  await page.getByRole("button", { name: "Grade submission" }).click();
  await expect(page.getByRole("heading", { name: "1 / 6 points" })).toBeVisible();
  await page.getByLabel("Test cases (JSON)").fill("[]");
  await page.getByRole("button", { name: "Grade submission" }).click();
  await expect(page.getByText(/Submit 1–30/)).toBeVisible();
  await expect(page.getByText("1 / 6 points")).toHaveCount(0);
});
