import { test, expect } from '@playwright/test';

test('Capture Screenshots Demo', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');

    const timestamp=Date.now(); //Everytime we capture screenshot it will save with timestamp

    // 1. Visible Page screenshot
    await page.screenshot({ path: 'screenshots/homepage.png' });

    // 2. Full-page scrollable screenshot
    await page.screenshot({path: 'screenshots/fullpage.png',fullPage: true});

    // 3. Screenshot of a specific element / locator
    await page.locator('.header-logo').screenshot({path: 'screenshots/logo.png'});

    // 4. Locate the Featured products section
    const featuredSection = page.locator('.product-grid.home-page-product-grid');

    // Ensure it is visible and scroll into view (Playwright auto-scrolls, but good practice)
    await expect(featuredSection).toBeVisible();

    // Capture screenshot of just that section
    await featuredSection.screenshot({path: 'screenshots/featured_products.png'});

});