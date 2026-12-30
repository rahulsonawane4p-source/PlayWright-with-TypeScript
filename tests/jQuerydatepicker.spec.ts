import { test, expect, Locator } from '@playwright/test';

test('JQuery datepicker', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const dateInput: Locator = page.locator('input#datepicker');
  await expect(dateInput).toBeVisible(); // check if it is visible

  // 1) using fill() method
  // await dateInput.fill('06/20/2025'); // mm/dd/yyyy

  // 2) select target date, directly select date using click action
  await dateInput.click(); // opens the date picker

  // select target date
  const year = '2027';
  const month = 'December';
  const date = '28';

  while (true) {
    const currentMonth = (await page.locator('.ui-datepicker-month').textContent())?.trim();
    const currentYear = (await page.locator('.ui-datepicker-year').textContent())?.trim();

    if (currentMonth === month && currentYear === year) {
      break;
    }

    // Future dates
    await page.locator('.ui-datepicker-next').click();

    // Past dates
    // await page.locator('.ui-datepicker-prev').click();
  }

  const allDates = await page.locator('.ui-datepicker-calendar td').all();

  for (let dt of allDates) {
    const dateText = (await dt.innerText()).trim();
    if (dateText === date) {
      await dt.click();
      break;
    }
  }

  console.log(`Selected date: ${await dateInput.inputValue()}`);

  await page.waitForTimeout(5000);
});