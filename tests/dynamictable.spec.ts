import { test, expect, Locator } from '@playwright/test';

test('Verify Chrome CPU in dynamic table', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-table');

  const table: Locator = page.locator('table.table');
  await expect(table).toBeVisible();

  // 1. Get all rows in the table body and print the count
  const rows: Locator = table.locator('tbody tr');
  const rowCount: number = await rows.count();
  console.log(`No of rows in a table :${rowCount}`);

  // 2. Dynamically find the index of the "CPU" column
  const headers: string[] = await table.locator('thead th').allInnerTexts();
  const cpuColIndex: number = headers.findIndex(
    (header) => header.trim() === 'CPU'
  );
  expect(cpuColIndex, 'CPU column should exist').toBeGreaterThan(-1);

  // 3. Find the "Chrome" row and extract its CPU load
  const chromeRow: Locator = rows.filter({ hasText: 'Chrome' });
  const chromeCpuValue: string = (
    await chromeRow.locator('td').nth(cpuColIndex).innerText()
  ).trim();
  console.log(`CPU load of Chrome: ${chromeCpuValue}`);

  // 4. Read the yellow box label and print it
  const yellowBoxText: string = (await page.locator('#chrome-cpu').innerText()).trim();
  console.log(`Chrome CPU load from yellow box: ${yellowBoxText}`);

  // 5. Compare and print the result
  if (yellowBoxText.includes(chromeCpuValue)) {
    console.log('CPU load of Chrome is equal');
  } else {
    console.log('CPU load of Chrome is not equal');
  }

  expect(yellowBoxText).toContain(chromeCpuValue);
});