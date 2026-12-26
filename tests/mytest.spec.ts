import {test,expect} from "@playwright/test";


//Syntax
/*test("title",()=>{

    //step1
    //step2
    //step3

})
    */

//fixture - it is a global variable  : page, browser

test("Verify page title", async ({ page }) => {
    
    await page.goto("https://playwright.dev/"); //launching browser

    const title: string = await page.title(); //get title of page
    console.log("Title:", title);

    await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
});