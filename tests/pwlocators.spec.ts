/*
Locators - Identifies the element on the page
DOM = Document Object Model

There are different types of locators available in Playwright.

1) page.getByRole()	Role and accessible name (button, link, heading, checkbox...)	
page.getByRole('button', { name: 'Log in' })

2) page.getByText()	Text content	
page.getByText('Welcome, student!')

3) page.getByLabel()	The text of the form label	
page.getByLabel('Username')

4) page.getByPlaceholder()	The placeholder of an input	
page.getByPlaceholder('Enter your password')

5) page.getByAltText()	The alt text of an image	
page.getByAltText('Green circle')

6) page.getByTitle()	The title attribute	
page.getByTitle('Notes saved today')

7) page.getByTestId()	The data-testid attribute	
page.getByTestId('welcome')

*/

    import { test, expect, Locator } from "@playwright/test";

    test("Verify Playwright Locators", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    // 1. page.getByAltText() - Identifies the element by its alt text
    const logo: Locator = page.getByAltText("logo image"); // replace with exact alt text from the page
    await expect(logo).toBeVisible();
    
    //2. page.getByText() - Find an element by the text it contains. you can match by a substring, exact string
    //Locate by visible text
    //Use this locator to find non interactive elements like div, span, p, h1, h2, h3, h4, h5, h6, etc.
    //For interactive elements like button, a, input, etc. use getByRole() instead of getByText() for better accessibility and reliability.
    /*
    <p>Welcome</p>
    <div>Hello World</div>
    */
    //const text: Locator = page.getByText("PlaywrightPractice"); // locate by exact text
    //await expect(text).toBeVisible();

    await expect(page.getByText("PlaywrightPractice", { exact: true }).first()).toBeVisible(); // locate by exact text


    //3. page.getByRole() - Locating by Role (role is not an attribute, it is a property of the element that defines its purpose or function in the user interface. It is used to improve accessibility and assistive technologies.
    /* Role locators include buttons, checkboxes, Links, Headings, Lists, Tables, Textboxes, etc. 
    and follow W3C specifications for ARAI role
    Prefer for interactive elements like button, checkboxes, links, lists, headings, tables, etc
    */

     // 1. getByText() - narrowed with exact: true and .first() to avoid strict mode violation
  await expect(page.getByText("PlaywrightPractice", { exact: true }).first()).toBeVisible();

  // 2. getByRole() - scoped to #role-locators so it doesn't hit the other 5 "Home" links
  await expect(page.getByRole("heading", { name: "PlaywrightPractice" })).toBeVisible();

  //4. page.getByLabel() - Locating by Label (label is an HTML element that provides a user-readable description for a form control, such as an input field, checkbox, or radio button. It is used to improve accessibility and usability of web forms.)
  //Prefer for form controls like input, textarea, select, checkbox, radio button, etc.
    await page.getByLabel("Email Address:").fill("rahulsonawane4p@gmail.com");
    await page.getByLabel("Password:").fill("1234567890");
    await page.getByLabel("Your Age:").fill("30");

    //5. page.getByPlaceholder() - Locating by Placeholder (placeholder is an HTML attribute that provides a short hint or description of the expected value for an input field. It is displayed inside the input field when it is empty and disappears when the user starts typing.)
    //Prefer for input fields like text, email, password, search, etc.
    await page.getByPlaceholder("Enter your full name").fill("Rahul Sonawane");
    await page.getByPlaceholder("Phone number (xxx-xxx-xxxx)").fill("123-456-7890");

    //6. page.getByTitle() - Locating by Title (title is an HTML attribute that provides additional information about an element. It is displayed as a tooltip when the user hovers over the element.)
    //Prefer for elements that have a title attribute like links, buttons, images, etc.
    //const link: Locator = await page.getByTitle("Home page link")
    //expect (link).toHaveText("Home");

    await expect(page.getByTitle("Home page link")).toHaveText("Home"); // locate by title attribute and link is there or not
    await expect (page.getByTitle("HyperText Markup Language")).toHaveText("HTML"); // locate by title attribute and link is there or not
    await expect (page.getByTitle("Tooltip text")).toHaveText("This text has a tooltip"); // locate by title attribute and link is there or not

    //7. page.getByTestId() - Locating by Test ID (test id is a custom attribute that is added to an element for testing purposes. It is used to uniquely identify an element in the DOM and make it easier to locate and interact with it in automated tests.)
    //Prefer for elements that have a data-testid attribute like buttons, links, inputs, etc.
    await expect(page.getByTestId("edit-profile-btn")).toHaveText("Edit Profile"); // locate by test id attribute and link is there or not

  });
