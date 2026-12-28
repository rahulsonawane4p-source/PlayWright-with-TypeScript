import { test, expect, Locator } from "@playwright/test";

test("Autosuggest Dropdown", async ({ page }) => {
    await page.goto("https://www.google.com/");

    // Target Google's search textarea
    await page.locator("textarea[name='q']").fill("smart"); // Search text

    // Target the visible auto-suggestion options in Google's dropdown
    const options: Locator = page.locator("ul[role='listbox'] > li:visible");
    await options.first().waitFor({ timeout: 10000 });

    const count: number = await options.count();
    console.log("Total suggested options:", count);

    // printing all the suggested options in the console
    if (count > 5) {
        console.log("5 th option:", await options.nth(5).innerText());
    }
    console.log("Printing all the auto suggestions....");
    for (let i = 0; i < count; i++) {
        console.log(await options.nth(i).textContent());
    }

    const optionsText: string[] = (await options.allTextContents()).map(text => text.trim());
    console.log("Suggested options:", optionsText);

    await page.waitForTimeout(5000);
});