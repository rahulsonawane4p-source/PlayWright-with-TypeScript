import { test, expect } from '@playwright/test';

test('Test Automation Practice - Complete Demo', async ({ context, page }) => {

    test.setTimeout(180000); // Increased total test timeout (3 mins) because of multiple 5s waits

    await page.goto('https://testautomationpractice.blogspot.com/');

    // ==========================================
    // 1. Form Inputs (Name, Email, Phone, Address)
    // ==========================================
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('Rahul Sahebrao');
    await page.getByRole('textbox', { name: 'Enter EMail' }).fill('rahulsonawane4p@gmail.com');
    await page.getByRole('textbox', { name: 'Enter Phone' }).fill('9175568893');
    await expect(page.getByRole('textbox', { name: 'Address:' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Address:' }).fill('Malegaon');

    // ==========================================
    // 2. Radio Button, Checkboxes & Dropdowns
    // ==========================================
    await page.getByRole('radio', { name: 'Male', exact: true }).check();
    await page.getByRole('checkbox', { name: 'Sunday' }).check();
    await page.getByRole('checkbox', { name: 'Tuesday' }).check();
    await page.getByRole('checkbox', { name: 'Saturday' }).check();
    await page.getByLabel('Country:').selectOption('india');
    await page.getByLabel('Colors:').selectOption('blue');
    await page.getByLabel('Sorted List:').selectOption(['cheetah', 'deer', 'dog']);

    // ==========================================
    // 3. Datepickers & Date Range
    // ==========================================
    await page.locator('#datepicker').click();
    await page.getByRole('link', { name: '30' }).click();
    await page.locator('#txtDate').click();
    await page.getByRole('link', { name: '30' }).click();
    await page.getByPlaceholder('Start Date').fill('2026-12-29');
    await page.getByPlaceholder('End Date').fill('2026-12-30');
    await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('You selected a range of 1')).toBeVisible();
    await page.waitForTimeout(5000); // Wait to observe date range result

    // ==========================================
    // 4. Single & Multiple File Uploads
    // ==========================================
    // Ensure these PDF files exist in your project root folder (C:\PlayWright with TypeScript\)
    await page.locator('#singleFileInput').setInputFiles('QA_Talentium_North_India_30Dec2026.pdf');
    await page.locator('#multipleFilesInput').setInputFiles([
        'QA_Talentium_North_India_30Dec2026.pdf',
        'QA_Talentium_South_India_30Dec2026.pdf',
        'QA_Talentium_Central_India_30Dec2026.pdf'
    ]);
    await page.waitForTimeout(5000); // Wait to verify selected filenames

    // ==========================================
    // 5. Static & Dynamic Web Tables
    // ==========================================
    await expect(page.getByRole('heading', { name: 'Static Web Table' })).toBeVisible();
    await page.getByRole('cell', { name: 'Learn Selenium' }).click();
    // Using regex because dynamic CPU/network numbers change on every reload
    await expect(page.getByText(/CPU load of Chrome process:/)).toBeVisible();
    await expect(page.getByText('Memory Size of Firefox')).toBeVisible();
    await expect(page.getByText(/Network speed of Chrome/)).toBeVisible();

    // ==========================================
    // 6. Pagination Web Table Checkboxes
    // ==========================================
    await page.locator('td:nth-child(4) > input').first().check();
    await page.locator('tr:nth-child(3) > td:nth-child(4) > input').check();
    await page.getByRole('link', { name: '2', exact: true }).click();
    await page.locator('td:nth-child(4) > input').first().check();
    await page.locator('tr:nth-child(5) > td:nth-child(4) > input').check();
    await page.getByRole('link', { name: '3', exact: true }).click();
    await page.locator('tr:nth-child(3) > td:nth-child(4) > input').check();
    await page.getByRole('link', { name: '4', exact: true }).click();
    await page.locator('tr:nth-child(5) > td:nth-child(4) > input').check();

    // ==========================================
    // 7. Section Form Inputs
    // ==========================================
    await expect(page.locator('#input1')).toBeVisible();
    await page.locator('#input1').fill('Rahul');
    await page.locator('#input2').fill('Sahebrao');
    await page.locator('#input3').fill('Sonawane');

    // ==========================================
    // 8. Hidden Elements & AJAX Page
    // ==========================================
    await page.getByRole('link', { name: 'Hidden Elements & AJAX' }).click();
    await page.waitForTimeout(5000); // Wait for new page / AJAX elements to load
    await page.getByRole('textbox', { name: 'Input Box 1:' }).fill('Test');
    await page.getByRole('checkbox', { name: 'Checkbox' }).check();
    await page.goBack(); // Return to the main practice page for steps 9–15
    await page.waitForTimeout(5000);

    // ==========================================
    // 9. Wikipedia Search & New Tab
    // ==========================================
    await page.locator('#Wikipedia1_wikipedia-search-input').fill('Laptop');
    await page.locator('input[type="submit"]').click();
    const [page1] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('link', { name: 'Laptop', exact: true }).click()
    ]);
    await page1.waitForLoadState();
    await expect(page1.locator('#firstHeading').getByText('Laptop')).toBeVisible();
    await page.waitForTimeout(5000); // Wait to view Wikipedia tab
    await page.bringToFront();

    // ==========================================
    // 10. Dynamic Button (START -> STOP)
    // ==========================================
    await page.getByRole('button', { name: 'START' }).click();
    await page.getByRole('button', { name: 'STOP' }).click();

    // ==========================================
    // 11. Alerts (Simple, Confirm, Prompt)
    // ==========================================
    page.once('dialog', async (dialog) => {
        console.log(`Simple Alert: ${dialog.message()}`);
        await dialog.accept();
    });
    await page.getByRole('button', { name: 'Simple Alert' }).click();

    page.once('dialog', async (dialog) => {
        console.log(`Confirm Alert: ${dialog.message()}`);
        await dialog.accept(); // Must accept to display "You pressed OK!"
    });
    await page.getByRole('button', { name: 'Confirmation Alert' }).click();
    await expect(page.getByText('You pressed OK!')).toBeVisible();

    page.once('dialog', async (dialog) => {
        console.log(`Prompt Alert: ${dialog.message()}`);
        await dialog.accept('Rahul Sonawane'); // Pass name so prompt greeting matches
    });
    await page.getByRole('button', { name: 'Prompt Alert' }).click();
    await expect(page.getByText('Hello Rahul Sonawane! How are')).toBeVisible();
    await page.waitForTimeout(5000); // Wait to observe alert results

    // ==========================================
    // 12. New Tab Button
    // ==========================================
    const [page2] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('button', { name: 'New Tab' }).click()
    ]);
    await page2.waitForLoadState();
    await expect(page2.getByRole('heading', { name: 'SDET-QA Blog' })).toBeVisible();
    await page.waitForTimeout(5000); // Wait to view SDET-QA Blog tab
    await page.bringToFront();

    // ==========================================
    // 13. Multiple Popup Windows
    // ==========================================
    await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('button', { name: 'Popup Windows' }).click()
    ]);
    await page.waitForTimeout(5000); // Wait for both Playwright & Selenium popups to open

    const allPages = context.pages();
    for (const currentPage of allPages) {
        await currentPage.waitForLoadState();
        const title = await currentPage.title();
        if (title.includes('Playwright')) {
            await expect(currentPage.getByRole('link', { name: /Playwright/i }).first()).toBeVisible();
        } else if (title.includes('Selenium')) {
            await expect(currentPage.getByRole('link', { name: /Selenium/i }).first()).toBeVisible();
        }
    }
    await page.bringToFront();

    // ==========================================
    // 14. Hover, Double-Click Copy & Drag-and-Drop
    // ==========================================
    await page.getByRole('button', { name: 'Point Me' }).hover();
    await page.locator('#field1').fill('Test1');
    await page.getByRole('button', { name: 'Copy Text' }).dblclick(); // Copies field1 -> field2
    await expect(page.locator('#field2')).toHaveValue('Test1');

    await page.locator('#draggable').dragTo(page.locator('#droppable'));
    await expect(page.getByText('Dropped!')).toBeVisible();
    await page.waitForTimeout(5000); // Wait to observe copy & drag-drop results

    // ==========================================
    // 15. Scrolling Dropdown
    // ==========================================
    await page.getByRole('textbox', { name: 'Select an item' }).click();
    await page.getByText('Item 32').click();
    await page.waitForTimeout(5000); // Final wait before browser closes

});