import { test, expect } from '@playwright/test';

test('Apply coupon', async ({ page }) => {
  await page.goto('/catalog');

  await page.getByRole('link', { name: 'View Running Shoes' }).click();
  
  await page.getByRole('button', { name: 'Add to cart' }).click();

  await page.getByRole('button', { name: 'Proceed to checkout' }).click();

  await page.locator('#coupon-code').fill("UST10");

  await expect(page.locator('.order-summary')).toContainText('-Rs. 450');
});