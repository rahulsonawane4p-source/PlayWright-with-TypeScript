import { test, expect, Locator } from '@playwright/test';

test('Read data from table and verify search', async ({ page }) => {
  await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');

  const table: Locator = page.locator('#example');
  await expect(table).toBeVisible();

  // 1. Check if rows are present or not
  const rows: Locator = table.locator('tbody tr');
  const rowCount: number = await rows.count();
  console.log(`No of rows in a table :${rowCount}`);

  if (rowCount > 0) {
    console.log('Rows are present in the table');

    // 2. Check if first page has data and read it
    console.log('First page data:');
    for (let i = 0; i < rowCount; i++) {
      const rowText = (await rows.nth(i).innerText()).trim();
      console.log(rowText);
    }

    // 3. Enter data in search box and compare if it is in first page or not
    const searchData = 'Airi Satou';
    const searchBox: Locator = page.locator('input[type="search"]');
    await searchBox.fill(searchData);

    const filteredRows: Locator = table.locator('tbody tr');
    await expect(filteredRows.first()).toContainText(searchData);

    const firstPageText: string = (await filteredRows.allInnerTexts()).join(' ');
    console.log(`Search data entered: ${searchData}`);

    if (firstPageText.includes(searchData)) {
      console.log(`${searchData} is present in the first page`);
    } else {
      console.log(`${searchData} is not present in the first page`);
    }

    expect(firstPageText).toContain(searchData);
  } else {
    console.log('No rows are present in the table');
  }

  expect(rowCount).toBeGreaterThan(0);
});