import { test, expect, Locator } from "@playwright/test";

test("Verify Dynamic XPath Locators on Demo Web Shop", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  // 1. Dynamic XPath using a variable (reusable for any top menu item)
  const menuName = "Books";
  const dynamicMenuLink: Locator = page.locator(`//ul[@class='top-menu']//a[normalize-space()='${menuName}']`);
  await expect(dynamicMenuLink).toBeVisible();

  // 2. Helper function for clicking/verifying any product button dynamically by product name
  const getAddToCartButtonByProduct = (productTitle: string): Locator => {
    return page.locator(
      `//h2[@class='product-title']/a[contains(text(),'${productTitle}')]/ancestor::div[@class='details']//input[@value='Add to cart']`
    );
  };
  const giftCardAddToCart = getAddToCartButtonByProduct("$25 Virtual Gift Card");
  await expect(giftCardAddToCart).toBeVisible();

  // 3. Dynamic XPath using contains() for partial/changing attributes or text
  const newsletterInput: Locator = page.locator("//input[contains(@id,'newsletter-email')]");
  await expect(newsletterInput).toBeVisible();

  // 4. Dynamic XPath using normalize-space() (handles leading/trailing spaces safely)
  const registerLink: Locator = page.locator("//a[normalize-space()='Register']");
  await expect(registerLink).toBeVisible();

  // 5. Dynamic XPath using starts-with()
  const searchBox: Locator = page.locator("//input[starts-with(@id,'small-search')]");
  await expect(searchBox).toBeVisible();

  // 6. Dynamic XPath using following-sibling (find the menu item right after a given one)
  const nextMenuAfterBooks: Locator = page.locator(
    "//ul[@class='top-menu']/li[a[normalize-space()='Books']]/following-sibling::li[1]/a"
  );
  await expect(nextMenuAfterBooks).toBeVisible();
  console.log("Menu after Books:", (await nextMenuAfterBooks.textContent())?.trim());

  // 7. Dynamic XPath matching multiple items (looping through dynamic product titles)
  const allProductTitles: Locator = page.locator("//h2[@class='product-title']/a");
  const count = await allProductTitles.count();
  console.log("Featured products found:", count);

  for (let i = 0; i < count; i++) {
    console.log(`Product ${i + 1}:`, (await allProductTitles.nth(i).textContent())?.trim());
  }

  // Wait for 2 seconds
  await page.waitForTimeout(2000);
});