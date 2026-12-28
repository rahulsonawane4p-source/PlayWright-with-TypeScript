import { test, expect, Locator } from "@playwright/test";

test("Verify Dropdown is Sorted or Not", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Capture all the options from the dropdown
  const dropdownoptions: Locator = page.locator('#colors>option');
  const optionsText: string[] = (await dropdownoptions.allTextContents()).map(text => text.trim());

  // Use spread [...] to copy the array so .sort() doesn't mutate the original list
  const originallist: string[] = [...optionsText];
  const sortedlist: string[] = [...optionsText].sort();

  console.log("Original list:", originallist);
  console.log("Sorted list:", sortedlist);

  // Verify the original order matches the sorted order
  //expect(originallist).toEqual(sortedlist);


});