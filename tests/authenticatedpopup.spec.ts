import { test, expect } from '@playwright/test';

// 1 - Directly pass login along with URL
test.only('Auth Popup - URL Approach', async ({ page }) => {
    await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');

    await expect(page.locator('p')).toContainText('Congratulations!');
    await page.waitForTimeout(5000);
});

// 2 - Pass login along with browser context
test('Auth Popup - Browser Context Approach', async ({ browser }) => {
    const context = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin'
        }
    });

    const page = await context.newPage();
    await page.goto('https://the-internet.herokuapp.com/basic_auth');

    await expect(page.locator('p')).toContainText('Congratulations!');
    await page.waitForTimeout(5000);

    await context.close();
});