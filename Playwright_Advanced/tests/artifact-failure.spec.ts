import { expect, test } from "../fixtures/app.fixture";

test.describe("Week 5 Day 3 - Artifact Failure Demo", () => {

  test("should attach artifacts on failure",
    async ({ page }) => {

      await page.goto("/");

      await expect(page.getByRole("heading", {name: "This Product Does Not Exist"})).toBeVisible();

  });

});