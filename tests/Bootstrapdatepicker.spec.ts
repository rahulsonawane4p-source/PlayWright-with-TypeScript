import { test, expect, Locator } from '@playwright/test';

test('Booking.com date picker (Bootstrap dropdown style)', async ({ page }) => {
  await page.goto('https://www.booking.com/');

  // Close the sign-in popup if it appears
  const closePopup: Locator = page.getByRole('button', { name: 'Dismiss sign-in info.' });
  if (await closePopup.isVisible()) {
    await closePopup.click();
  }

  // 1) Open the date picker dropdown
  const datePicker: Locator = page.locator('[data-testid="searchbox-dates-container"]');
  await expect(datePicker).toBeVisible();
  await datePicker.click();

  // Select target check-in date
  const year = '2027';
  const month = 'December';
  const date = '28';
  const targetMonthYear = `${month} ${year}`;

  while (true) {
    // Booking.com shows two months side by side
    const visibleMonths: string[] = await page
      .locator('[data-testid="searchbox-datepicker-calendar"] h3')
      .allInnerTexts();

    const isMonthVisible = visibleMonths.some(
      (text) => text.trim() === targetMonthYear
    );

    if (isMonthVisible) {
      break;
    }

    // Future dates
    await page.locator('button[aria-label="Next month"]').click();

    // Past dates
    // await page.locator('button[aria-label="Previous month"]').click();
  }

  // Click the target date cell
  const allDates = await page
    .locator('[data-testid="searchbox-datepicker-calendar"] span[data-date]')
    .all();

  for (let dt of allDates) {
    const dateValue = await dt.getAttribute('data-date');
    if (dateValue === '2027-12-28') {
      await dt.click();
      break;
    }
  }

  const selectedDateText = (await datePicker.innerText()).trim();
  console.log(`Selected date: ${selectedDateText}`);

  await page.waitForTimeout(5000);
});