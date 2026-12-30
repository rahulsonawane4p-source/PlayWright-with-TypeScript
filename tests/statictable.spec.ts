import{test, expect,Locator} from "@playwright/test"

test("Static Web Table", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const table:Locator=page.locator("table[name='BookTable'] tbody"); //Capture a table
    await expect(table).toBeVisible();

    //1)Count no of rows in a table

    const rows: Locator=table.locator("tr"); //returns all the rows including header
    await expect(rows).toHaveCount(7);  //7  //approach 1

    const rowCount: number=await rows.count();
    console.log("Number of rows in a table:", rowCount);
    expect (rowCount).toBe(7); // approach 2

    //2)Count no of Columns/headers

    //const columns:Locator= page.locator("table[name='BookTable'] tbody tr th");
    const columns:Locator= rows.locator("th");
    await expect(columns).toHaveCount(4);  //4  //approach 1

    const columncount: number=await columns.count();
    console.log("Number of columnc/header in a table:", columncount);
    expect (columncount).toBe(4); // approach 2

    //3)Read all data from 2nd row (index 2 means 3rd row including header)
    const secondRowCells:Locator=rows.nth(2).locator('td');
    const secondRowTexts: string[]=await secondRowCells.allInnerTexts();
    console.log("2nd Row Data:", secondRowTexts); //2nd Row Data: [ 'Learn Java', 'Mukesh', 'Java', '500' ]

    await expect(secondRowCells).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ]); //Assertion

    //4) Read all data from the table (excluding header)
    console.log("Printing all table data....");
    const allRowData=await rows.all(); // gets all row locators

    for(let row of allRowData.slice(1)) // slice(1) skips the header row (index 0)
    {
        const cols=await row.locator('td').allInnerTexts();
        console.log(cols.join('\t'));
    }

    //5) Print book names where author name is Mukesh
    console.log("Books written by Mukesh:");
    const mukeshBooks: string[]=[];

    for(let row of allRowData.slice(1)) // skip header row
    {
        const cells=await row.locator('td').allInnerTexts();
        const author=cells[1];
        const book=cells[0];

        if(author==='Mukesh')
        {
            console.log(`${author} \t ${book}`);
            mukeshBooks.push(book);
        }
    }

    expect(mukeshBooks).toHaveLength(2); //Assertion (optional)

    //6) Calculate the total price of all books
    let totalPrice: number=0;

    for(let row of allRowData.slice(1)) // skip header row
    {
        const cells=await row.locator('td').allInnerTexts();
        const price=cells[3];
        totalPrice=totalPrice+parseInt(price);
    }

    console.log("Total Price:", totalPrice);
    expect(totalPrice).toBe(7100); //Assertion (optional)

})