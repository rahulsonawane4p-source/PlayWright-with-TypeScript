

import{test, expect, Locator} from "@playwright/test";

test("Verify CSS Locators",async ({page})=>{

await page .goto("https://demowebshop.tricentis.com/");

// 1. CSS Locator by ID tag#id

// await expect(page.locator("#small-searchterms")).toBeVisible(); // identifies the element is present or not on the page
// await page.locator("#small-searchterms").fill("Laptop"); // fills the text in the input field
// await page.waitForTimeout(5000);

// 2. CSS Locator by Tag and Class tag.class
// await page.locator("input.search-box-text").fill("Laptop");
// await page.waitForTimeout(5000);

//3. CSS Locator by Tag and Attribute tag[attribute='value']
// await page.locator("input[name=q]").fill("Laptop");
// await page.waitForTimeout(5000);

//4. CSS Locator by Tag, Class and Attribute tag.class[attribute='value']
await page.locator("input.search-box-text[value='Search store']").fill("Laptop");
await page.waitForTimeout(5000);




})



