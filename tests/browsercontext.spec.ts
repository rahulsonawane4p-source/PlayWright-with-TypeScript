import{test, expect, Locator, chromium} from "@playwright/test";

// Browser---> Context----> Pages

//Browser-----> Chromium, Firefox, Webkit

//Contexts ---> we can have multiple contexts for multiple users/apps for the same browser 
                //Provide a way to operate multiple independent browser sessions.
                //A separate Incognito window (you can open multiple at the same time).

//Page -----> Page = A single Tab inside that Incognito window.    New Tab, Window, Popup

//Popup Window---> a popup window is a new tab or browser window that opens automatically when you click a button or link.

test("Browser Context Demo",async ()=>{

    const browser=await chromium.launch(); // create browser
    const context=await browser.newContext(); // create context

    //Creating 2 pages
    const page1=await context.newPage(); //page 1
    const page2=await context.newPage(); //page 2
    console.log("No of pages created:", context.pages().length);

    await page1.goto("https://playwright.dev/"); //On Single page 1st launch the Url and find title
    await expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright")

    await page2.goto("https://www.selenium.dev/");//on same page replace URL and find title 
    await expect(page2).toHaveTitle("Selenium");

    await page1.waitForTimeout(5000);
    await page2.waitForTimeout(5000);

   



})