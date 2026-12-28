import { test, expect, Locator } from "@playwright/test";

test("Verify Dropdown has Duplicate Options", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Capture all the options from the dropdown
  const dropdownOptions: Locator = page.locator('#colors>option'); // or '#animals>option'
  const optionsText: string[] = (await dropdownOptions.allTextContents()).map(text => text.trim());

  const uniqueOptions = new Set<string>();
  const duplicates: string[] = [];

  for (const text of optionsText) {
    if (uniqueOptions.has(text)) {
      duplicates.push(text);
    } else {
      uniqueOptions.add(text);
    }
  }

  console.log("Duplicate options:", duplicates);

  // Fails if any duplicate option is found
  expect(duplicates.length).toBe(0);
});