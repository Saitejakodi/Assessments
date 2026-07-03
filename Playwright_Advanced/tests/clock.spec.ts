import { test, expect } from '@playwright/test';

test('Freeze browser time', async ({ page }) => {
  await page.clock.install();

  await page.clock.setFixedTime(new Date('2025-01-01T10:00:00'));

  await page.goto('/catalog');

  await expect(page.getByRole('heading', { name: 'Product Catalog' })).toBeVisible();
});