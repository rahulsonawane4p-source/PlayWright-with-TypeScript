import {test, expect, Locator} from "@playwright/test"

test("Single Select DropDown", async ({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

//1) Select option from the dropdown

//await page.locator("#country").selectOption("India"); //By Visible text
//await page.locator("#country").selectOption({value:'uk'}); //By using Value attribute
//await page.locator("#country").selectOption({label:'Australia'}); //By using Label
//await page.locator("#country").selectOption({index:3}); //By using Index

//2) Check and Count No of options in the dropdown
const dropdownoptions:Locator = page.locator("#country>option");   
await expect(dropdownoptions).toHaveCount(10);

//3) Check an option present in the dropdown or not
//const optionsText:string[]=await dropdownoptions.allTextContents(); 
//console.log(optionsText) //print all options from dropdown but with some space and special characters

//remove space and character from the options
const optionsText:string[]=(await dropdownoptions.allTextContents()).map(text=>text.trim());
console.log(optionsText)
expect (optionsText).toContain('Japan'); //check japan is available or not in options

//4) Printing options from the dropdown
for (const option of optionsText)
{
    console.log(option)
}



await page.waitForTimeout(5000);




})