import { test, expect, Locator } from "@playwright/test";

test("Bootstrap hidden dropdown", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Login Steps
    await page.locator("input[name='username']").fill('Admin');
    await page.locator("input[name='password']").fill('admin123');
    await page.locator("button[type='submit']").click();

    // click on PIM by using getByText
    await page.getByText("PIM").click();

    // Clicked on Job Title dropdown from list of multiple dropdown
    await page.locator('form i').nth(2).click();

    // Wait for dropdown options to be visible before counting
    const options: Locator = page.locator("div[role='listbox'] span");
    await page.waitForTimeout(3000);

    // capture all the options from the dropdown and count
    const count: number = await options.count();
    console.log("Number of options in a dropdown:", count);

    // Print all options using for loop

    console.log(await options.allTextContents());

    console.log("Printing all options from dropdown....");
    for (let i = 0; i < count; i++) {
        console.log("All the Text Contents:",await options.nth(i).textContent());
    }

    // Or print all options as an array
    //const allOptions: string[] = (await options.allTextContents()).map(text => text.trim());
   // console.log("All options:", allOptions);

   // Select or Click on option
    for (let i = 0; i < count; i++) {
        const text = (await options.nth(i).innerText()).trim();
        console.log("Checking option:", text);

        if (text.toLowerCase().includes("automaton") || text.toLowerCase().includes("automation")) {
            await options.nth(i).click();
            console.log("Clicked:", text);
            break;
        }
    }

    await page.waitForTimeout(5000);
})