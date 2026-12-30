import { test, expect, FrameLocator } from "@playwright/test";

test("Frames Demo", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  // 1) Print total number of frames and their exact URLs
  const allFrames = page.frames();
  console.log("Total number of frames:", allFrames.length);
  for (let f of allFrames) {
    console.log("Frame URL:", f.url());
  }

  // Approach 1: using page.frameLocator() (recommended - auto-waits)

  /*const frame1 = page.frameLocator('frame[src="frame_1.html"]');
  await frame1.locator('input[name="mytext1"]').fill("Hello");*/

  /*const frame1: FrameLocator = page.frameLocator('frame[src="frame_1.html"]');
  await frame1.locator("[name='mytext1']").fill("Hello");
  console.log("Text entered in Frame 1");

  await page.waitForTimeout(5000);*/


//Approach 2: Using frameLocator()

const inputbox=page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']"); //page.frameLocator("[src='frame_1.html']") — Go inside Frame 1. and .locator("[name='mytext1']") — Find the textbox inside that frame.
await inputbox.fill("John"); //enter the text into the input box


});



// How to handle Inner Frames/ Nested Frame

test.only("Inner/child frames demo", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  const frame3=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'}); //find frame3

  if(frame3) //find frame 3 box and fill data
    {
        await frame3.locator("[name='mytext3']").fill("Welcome");
        const childFrames=frame3.childFrames();
        console.log("Child frames inside the frame 3:", childFrames.length) //Child frames inside the frame 3: 1
        const radio = childFrames[0].getByLabel("I am a human");
        await radio.focus();
        await radio.press("Space"); // triggers Google Form radio selection via keyboard
        await expect(radio).toBeChecked();
    }
     else
    {
        console.log("Frame 3 is not found..")
    }
        await page.waitForTimeout(5000);

});
