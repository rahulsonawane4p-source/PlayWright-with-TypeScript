import { test, expect } from '@playwright/test';

test('Handle Popups', async ({ context, page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Trigger the popup(s) and wait for at least the first popup event
    await Promise.all([
        page.waitForEvent('popup'),
        page.locator('#PopUp').click()
    ]);

    // Give a brief moment in case the button opens multiple popup windows
    await page.waitForTimeout(2000);

    // Get all open pages/windows in the current browser context
    const allPages = context.pages();
    console.log("Total windows opened:", allPages.length);

    // Loop through every opened popup (skip index 0 if that's the parent page)
    for (let i = 0; i < allPages.length; i++) {
        const currentPage = allPages[i];
        await currentPage.waitForLoadState();

        const title = await currentPage.title();
        const url = currentPage.url();
        console.log(`Window ${i + 1}: Title = "${title}", URL = "${url}"`);

        // Example: Interact with a specific popup by its title or URL
        if (title.includes('Playwright')) {
            await currentPage.locator('a:has-text("Get started")').click();
        }
    }

    // Switch focus back to the original parent page
    await page.bringToFront();
});