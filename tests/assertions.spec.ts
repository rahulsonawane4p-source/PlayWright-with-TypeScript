import { test, expect } from '@playwright/test';

test('Playwright Assertions Demo', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');

    // 1. Auto-retrying assertions (Web-first assertions - default timeout 5s)
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle('Demo Web Shop');

    const welcomeText = page.locator('text=Welcome to our store');
    await expect(welcomeText).toBeVisible(); // checks element is visible

    const searchBox = page.locator('#small-searchterms');
    await expect(searchBox).toBeEnabled(); // checks element is enabled
    await expect(searchBox).toBeEmpty(); // checks input has no value

    await searchBox.fill('Laptop');
    await expect(searchBox).toHaveValue('Laptop'); // checks input value

    const searchBtn = page.locator('.button-1.search-box-button');
    await expect(searchBtn).toBeAttached(); // checks element exists in DOM
    await searchBtn.click();

    // Verify navigation and results text after click
    await expect(page).toHaveURL(/.*search\?q=Laptop/);
    await expect(page.locator('.product-title')).toContainText('Laptop');

    // 2. Non-retrying assertions (executes once immediately)
    const pageTitle = await page.title();
    expect(pageTitle).toBe('Demo Web Shop. Search');
    expect(pageTitle.includes('Search')).toBeTruthy();

    // 3. Soft assertions (test keeps running even if this fails)
    await expect.soft(page.locator('#small-searchterms')).toBeVisible();

    // 4. Negative assertions (using .not)
    await expect(page.locator('#non-existent-id')).not.toBeVisible();

});