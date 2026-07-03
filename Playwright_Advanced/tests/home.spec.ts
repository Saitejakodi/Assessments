import{test,expect} from '@playwright/test';

test.describe('Home page', () => {
    test('Testing Home page', async ({page}) => {
        await page.goto('/home');
        await expect(page.getByRole("heading", {name:'SDET Retail Automation Lab'})).toBeVisible();

        await expect(page).toHaveTitle(/SDET Retail Automation Lab/);

        await expect(page.getByText("Day 1 launch target")).toBeVisible();

        await expect(page.getByText('retail application')).toBeVisible();

        await expect(page.getByTestId('header-cart-count')).toHaveText('0');

        await page.getByRole('link', {name:'Preview Products'}).click();

        await expect(page.getByRole('heading',{name:'Product Catalog'})).toBeVisible();

        await page.getByRole('searchbox').fill("headphones");
        
        await page.getByRole('button', {name: "search"}).click();

        await expect(page.getByRole('status')).toHaveText("Showing 1 product");

        await expect(page.getByRole('heading', {name: 'Noise Canceling Headphones'})).toBeVisible();
    })
})