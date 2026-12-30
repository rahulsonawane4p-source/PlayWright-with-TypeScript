import { test, expect } from '@playwright/test';

test('Autowaiting and forcing', async ({ page }) => {

    test.setTimeout(50000); // sets timeout for the entire test (50 seconds)

    await page.goto('https://demowebshop.tricentis.com/');

    // Assertions - Auto wait works (default 5 seconds)
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');  //verify URL is correct or not
    await expect(page.getByText('Welcome to our store')).toBeVisible({ timeout: 10000 });

    // Actions - Auto wait works (default 30 seconds)
    // Removed { force: true } so Playwright actually uses auto-waiting checks
    await page.locator('#small-searchterms').fill('Laptop');
    await page.locator('.button-1.search-box-button').click({ timeout: 15000 });

});