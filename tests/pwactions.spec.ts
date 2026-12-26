import {test, expect, Locator} from "@playwright/test";

// 1. Text Input / Text Box/ Input Box - An input field where users can enter text. It can be single-line or multi-line (textarea). Text input fields are commonly used for forms, search boxes, and user input.

test("Text Input Actions", async ({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

const textbox: Locator=page.locator("#name");  //we have identified the textbox now we can perform diff actions on this textbox

await expect(textbox).toBeVisible(); // verifies the textbox is visible on the page
await expect(textbox).toBeEnabled(); // verifies the textbox is enabled on the page

const maxLength: string | null = await textbox.getAttribute("maxlength"); //returns the value of the attribute maxlength of the textbox
expect(maxLength).toBe("15"); //verifies the value of the attribute maxlength is 15

await textbox.fill("Rahul Sonawane"); //fills the text in the textbox

//console.log("text content of FirstName :", await textbox.textContent()); //returns empty
const enteredValue: string = await textbox.inputValue(); //returns the value of text box
console.log("Input Value of FirstName :", enteredValue); //returns the value of text box
expect(enteredValue).toBe("Rahul Sonawane"); //verifies the value of the text box

await page.waitForTimeout(3000); //waits for 3 seconds

})


//2. Radio Button - A radio button is a graphical user interface element that allows users to select one option from a predefined set of mutually exclusive options. Radio buttons are typically represented as small circular buttons, and when one button is selected, the others in the same group are automatically deselected. They are commonly used in forms and surveys where users need to make a single choice among multiple options.

test("Radio Button Actions", async ({page})=>{ //only will run this test case only and ignore all other test cases in the file

await page.goto("https://testautomationpractice.blogspot.com/");

const maleRadio: Locator = page.locator("#male"); //we have identified the male radio button now we can perform diff actions on this radio button
await expect(maleRadio).toBeVisible(); // verifies the male radio button is visible on the page
await expect(maleRadio).toBeEnabled(); // verifies the male radio button is enabled on the page

expect(await maleRadio.isChecked()).toBe(false); //verifies the male radio button is not selected
await maleRadio.check(); //selects the male radio button
expect(await maleRadio.isChecked()).toBe(true); //verifies the male radio button is selected
await expect(maleRadio).toBeChecked(); //verifies the male radio button is selected // Prefer this method only for checking the radio button is selected or not instead of using isChecked() method

})

//3. Checkbox - A checkbox is a graphical user interface element that allows users to make multiple selections from a set of options. It is typically represented as a small square box that can be either checked (selected) or unchecked (deselected). Checkboxes are commonly used in forms, surveys, and settings where users can choose one or more options independently.

test.only("CheckBox Actions", async ({page})=>{ //only will run this test case only and ignore all other test cases in the file

await page.goto("https://testautomationpractice.blogspot.com/");

//1. Select specific checkbox (sunday) using getByLabel and assert
const sundayCheckbox: Locator = page.getByLabel("Sunday"); //we have identified the sunday checkbox now we can perform diff actions on this checkbox
//await sundayCheckbox.check(); //selects the sunday checkbox
//expect(sundayCheckbox).toBeChecked(); //verifies the sunday checkbox is checked

//2. Select all checkboxes and assert means check all checkboxes are selected or not (here we just capture the checkboxes)
const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']; //array of all days
const checkboxes: Locator[] = days.map(index => page.getByLabel(index)); //creates an array of all checkboxes
expect(checkboxes.length).toBe(7); //verifies the length of the array is 7
//await Promise.all(checkboxes.map(checkbox => checkbox.check())); //selects all checkboxes using map function

//3. Select all checkboxes using for loop 

/*for (const checkbox of checkboxes) 
{
  await checkbox.check(); //selects all checkboxes using for loop
  await expect(checkbox).toBeChecked(); //verifies the checkbox is checked
}
await page.waitForTimeout(3000);
*/

//4. Select last 3 Checkboxex and assert (Friday, Saturday, Sunday)
/*for (const checkbox of checkboxes.slice(-3)) 
{
  await checkbox.check(); //selects all checkboxes using for loop
  await expect(checkbox).toBeChecked(); //verifies the checkbox is checked
}
  
await page.waitForTimeout(3000);*/

//5. Uncheck last 3 Checkboxex and assert (Friday, Saturday, Sunday)
/*for (const checkbox of checkboxes.slice(-3)) 
{
  await checkbox.uncheck(); //unchecks all checkboxes using for loop
  await expect(checkbox).not.toBeChecked(); //verifies the checkbox is not checked
}
await page.waitForTimeout(3000);
*/

//6. Select the checkbox which is Unselected and Unselect the checkbox which is selected///'
//Toggle checkboxes: If checked, uncheck it; if unchecked, check it. Assert state flipped correctly.

/*for (const checkbox of checkboxes) 
{
    if (await checkbox.isChecked())
    {
        // this 2 statement applicable only if checkboxes is checked
        await checkbox.uncheck(); // unchecks checkbox using for loop
        await expect(checkbox).not.toBeChecked(); // verifies the checkbox is not checked
    }
    else
    {
        // this 2 statement applicable only if checkboxes not checked
        await checkbox.check(); // selects checkbox using for loop
        await expect(checkbox).toBeChecked(); // verifies the checkbox is checked
    }
}
    */


//7. select randomly checkbox by index (1, 3, 6) and assert

/*const indexes: number[] = [1, 3, 6]; //array of indexes of checkboxes to be selected

for (const i of indexes) 
{
    await checkboxes[i].check(); // selects checkbox using for loop
    await expect(checkboxes[i]).toBeChecked(); // verifies the checkbox is checked
}
*/

//8. Select the checkbox based on Label
const weekname: string = "Friday"; //label of the checkbox to be selected

for (const label of days) 
{
    if (label.toLowerCase() === weekname.toLowerCase()) 
    {
        const checkbox = page.getByLabel(label); 
        await checkbox.check(); // selects the matching checkbox
        await expect(checkbox).toBeChecked(); // verifies the checkbox is checked
    }
}




await page.waitForTimeout(3000); //waits for 3 seconds

})







