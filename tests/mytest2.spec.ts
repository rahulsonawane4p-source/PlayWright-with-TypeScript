import {test,expect} from "@playwright/test";


//Syntax
/*test("title",()=>{

    //step1
    //step2
    //step3

})
    */

//fixture - it is a global variable  : page, browser

test("Verify page URL", async ({ page }) => {
    await page.goto("https://playwright.dev/"); //launching browser

    let url: string = await page.url(); //get title of page
    console.log("Title:", url);

    await expect(page).toHaveURL("https://playwright.dev/");
});