import {test, expect, Locator} from "@playwright/test"

test("Multi Select DropDown", async ({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

//1) Select option from the dropdown - 4 ways
//await page.locator("#colors").selectOption(['Red','Blue','Green']); //using visible text
//await page.locator("#colors").selectOption(['red','green','white']); //using value attribute
//await page.locator("#colors").selectOption([ {label:'Red'}, {label:'Green'}, {label:'Yellow'} ]); //using label 
//await page.locator("#colors").selectOption([{ index: 0 }, { index: 2 }, { index: 4 }]); // using index

//2) Check and Count No of options in the dropdown
const dropdownoptions:Locator = page.locator("#colors>option");   
await expect(dropdownoptions).toHaveCount(7);

//3) Check an option present in the dropdown or not

//remove space and character from the options
const optionsText:string[]=(await dropdownoptions.allTextContents()).map(text=>text.trim());
console.log(optionsText)
expect (optionsText).toContain('Green'); //check Green is available or not in options

//4) Printing options from the dropdown
for (const option of optionsText)
{
    console.log(option)
}

await page.waitForTimeout(5000);




})