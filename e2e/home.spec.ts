import { test, expect } from "@playwright/test";

test("home page has link to microphone setup", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /hello world/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /microphone setup/i })).toBeVisible();
});
