import { test, expect } from '@playwright/test';

test('Handle Tabs', async ({ context, page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Wait for the new tab to open simultaneously with the button click
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator("button[onclick='myFunction()']").click()
        // Or using your XPath:
        // page.locator('//*[@id="HTML4"]/div[1]/button').click()
    ]);

    // Wait for the new tab to finish loading
    await newPage.waitForLoadState();

    // Verify or interact with both tabs
    console.log("Parent Page Title:", await page.title());
    console.log("New Tab Title:", await newPage.title());

    // Example assertion on the new tab (adjust URL/title as needed)
    // await expect(newPage).toHaveURL(/.*expected-url/);

    // Switch focus back to the original tab if you need to continue testing there
    await page.bringToFront();
});