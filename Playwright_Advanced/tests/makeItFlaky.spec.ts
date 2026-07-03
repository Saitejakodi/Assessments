import { expect, test } from "@playwright/test";
 
const flakyDemo =
  process.env.W5D1_SHOW_FLAKES === "true"
    ? test.describe
    : test.describe.skip;
 
flakyDemo("Intentionally flaky example", () => {
 
  test("bad example: asserts cart total before the async request has settled", async ({ page }) => {
    await page.goto("/debug-lab");
 
    await page.getByRole("button", { name: "Refresh cart total" }).click();
 
    await expect(page.getByTestId("debug-cart-total")).toHaveText("Rs. 9,297", {
      timeout: 100
    });
  });
 
  test("bad example: brittle product locator depends on card position", async ({ page }) => {
    await page.goto("/catalog");
 
    await page.locator(".product-grid article:nth-child(2) a").click();
 
    await expect(
      page.getByRole("heading", { name: "Travel Backpack" })
    ).toBeVisible();
  });
 
});
 