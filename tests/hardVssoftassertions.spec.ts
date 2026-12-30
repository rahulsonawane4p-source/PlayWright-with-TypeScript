import { test, expect } from '@playwright/test';

test('Hard and Soft Assertions Demo', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');

    // ==========================================
    // 1. HARD ASSERTIONS (default expect)
    // ==========================================
    // If a hard assertion fails, the test STOPS immediately
    // and the remaining lines below it will NOT execute.

    await expect(page).toHaveTitle('Demo Web Shop'); // Passes
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/'); // Passes

    // Uncomment the line below to see it stop the test immediately:
    // await expect(page).toHaveTitle('Wrong Title');

    const welcomeText = page.locator('text=Welcome to our store');
    await expect(welcomeText).toBeVisible(); // Passes

    // ==========================================
    // 2. SOFT ASSERTIONS (expect.soft)
    // ==========================================
    // If a soft assertion fails, Playwright records the failure
    // but CONTINUES executing the rest of the test.
    // The test is still marked as FAILED at the end.

    await expect.soft(page).toHaveTitle('Wrong Title - Soft'); // Fails, but test continues
    await expect.soft(page.locator('#small-searchterms')).toBeVisible(); // Still executes and passes

    // Search action still runs even though the soft assertion above failed
    await page.locator('#small-searchterms').fill('Laptop');
    await page.locator('.button-1.search-box-button').click();

    await expect.soft(page).toHaveURL(/.*search\?q=Laptop/); // Still executes and passes

});