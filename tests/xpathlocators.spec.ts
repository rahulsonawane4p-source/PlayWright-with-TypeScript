import { test, expect, Locator } from "@playwright/test";

test("Verify XPath Locators on Demo Web Shop", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  // 1. Absolute XPath (must start with xpath= because of the single leading /)
  const absoluteLogo: Locator = page.locator("xpath=/html/body/div[4]/div[1]/div[1]/div[1]/a/img");
  await expect(absoluteLogo).toBeVisible();

  // 2. Relative XPath (starts with // so xpath= is optional)
  const relativeLogo: Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");
  await expect(relativeLogo).toBeVisible();

  // 3. XPath with contains()
  const containsLogo: Locator = page.locator("//img[contains(@alt,'Tricentis Demo')]");
  await expect(containsLogo).toBeVisible();

  // 4. XPath with starts-with()
  const startsWithLogo: Locator = page.locator("//img[starts-with(@alt,'Tricentis')]");
  await expect(startsWithLogo).toBeVisible();

  // 5. XPath with text() (use an element with actual inner text, such as a link)
  const registerLink: Locator = page.locator("//a[text()='Register']");
  await expect(registerLink).toBeVisible();

  // 6. XPath with and / or
  const andLogo: Locator = page.locator(
    "//img[@alt='Tricentis Demo Web Shop' and @src='/Themes/DefaultClean/Content/images/logo.png']"
  );
  await expect(andLogo).toBeVisible();

  // 7. XPath with parent/child relationship
  const childLogo: Locator = page.locator("//div[@class='header-logo']/a/img");
  await expect(childLogo).toBeVisible();

  // 8. XPath with sibling axis (top menu: Computers is the sibling after Books)
  const siblingLink: Locator = page.locator("//ul[@class='top-menu']/li[a[contains(text(),'Books')]]/following-sibling::li[1]/a");
  await expect(siblingLink).toBeVisible();

  // 9. XPath with position() / index
  const firstMenuItem: Locator = page.locator("(//ul[@class='top-menu']/li/a)[1]");
  await expect(firstMenuItem).toBeVisible();

  // 10. XPath with last()
  const lastMenuItem: Locator = page.locator("(//ul[@class='top-menu']/li/a)[last()]");
  await expect(lastMenuItem).toBeVisible();

  // Wait for 2 seconds
  await page.waitForTimeout(2000);
});