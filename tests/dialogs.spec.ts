// alert(), confirm(), prompt() dialogs / JS alerts
// Reference: https://playwright.dev/docs/dialogs#alert-confirm-prompt-dialogs

// 1) By default, dialogs are auto-dismissed by Playwright, so you don't have to handle them
// 2) However, you can register a dialog handler before the action that triggers the dialog to either dialog.accept() or dialog.dismiss()

import { test, expect, Locator } from "@playwright/test";

test("Simple Dialog", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Register the dialog handler BEFORE clicking the button
  page.on("dialog", async (dialog) => {
    console.log("Dialog Type:", dialog.type());
    console.log("Dialog Text:", dialog.message());
    await dialog.accept(); // clicks OK
  });

  await page.locator('#alertBtn').click(); // Opens dialog

  await page.waitForTimeout(5000);
});







test("Confirmation Dialog/Alert", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Register the dialog handler BEFORE clicking the button
  page.on("dialog", async (dialog) => {
    console.log("Dialog Type:", dialog.type());
    expect(dialog.type()).toContain("confirm"); // verify dialog type

    console.log("Dialog Text:", dialog.message());
    expect(dialog.message()).toContain("Press a button!"); // verify dialog message

    if (dialog.type() === "confirm") {
      console.log("Confirm dialog verified");
      await dialog.accept(); // clicks OK
      // await dialog.dismiss(); // clicks Cancel (uncomment to test Cancel)
    } else {
      console.log("Unexpected dialog type:", dialog.type());
      await dialog.dismiss();
    }
  });

  await page.locator('#confirmBtn').click(); // Opens dialog

  const text: string = (await page.locator('#demo').innerText()).trim();
  console.log("Output text:", text);

  await page.waitForTimeout(5000);
});







test.only("Prompt Dialog/Alert", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const inputText = "Rahul";

  // Register the dialog handler BEFORE clicking the button
  page.on("dialog", async (dialog) => {
    console.log("Dialog Type:", dialog.type());
    expect(dialog.type()).toContain("prompt"); // verify dialog type

    console.log("Dialog Text:", dialog.message());
    expect(dialog.message()).toContain("Please enter your name:"); // verify dialog message

    console.log("Default Value:", dialog.defaultValue());
    expect(dialog.defaultValue()).toContain("Harry Potter"); // verify default text in input box

    if (dialog.type() === "prompt") {
      console.log("Prompt dialog verified");
      await dialog.accept(inputText); // enters text and clicks OK
      // await dialog.dismiss(); // clicks Cancel (uncomment to test Cancel)
    } else {
      console.log("Unexpected dialog type:", dialog.type());
      await dialog.dismiss();
    }
  });

  await page.locator('#promptBtn').click(); // Opens Prompt dialog

  // Extract and verify the result text after OK or Cancel
  const text: string = (await page.locator('#demo').innerText()).trim();
  console.log("Output text:", text);

  if (text === `Hello ${inputText}! How are you today?`) {
    console.log("User entered name and clicked OK");
  } else if (text === "User cancelled the prompt.") {
    console.log("User clicked Cancel");
  } else {
    console.log("Unexpected output text:", text);
  }

  expect(text).toBe(`Hello ${inputText}! How are you today?`);
  await page.waitForTimeout(5000);
});