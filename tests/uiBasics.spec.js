const {test, expect} = require('@playwright/test');

//Test constant we have defined above is from playright libs and below is the TCs, ...
// ... it has TC name and metho/func and add async as JS is not synchronized, ...
// ... if you provide any var in {} it will be from playwright lib, else its your own
test('First Test Case', async ({browser}) => {
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   console.log(await page.title());
   // Validate the Page title
   expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
   await page.locator("//input[@id='username']").fill("rahulshettyacademy");
   await page.locator("//input[@id='password']").fill("learning");
   //Fetch and validate the attribute of the element
   const blink_text_locator = page.locator("//a[contains(@href,'documents')]");
   await expect(blink_text_locator).toHaveAttribute("class","blinkingText");
   //Now click on that link, switch to that page, Promise feature allows you to combine all the ..... 
   // ..... actions/evets to be completed all together, it has pending, rejected and fulfilled status inside
   // NOTE: here if wait for event is put after click, then the event is done already, if top then click has to happen for the event to happen, now with promise
   // ..... event will be on hold and click happens then event is resumed and even is captured and page var is returned, and click doesn't return any so only one value in the array - page2
   const [page2] = await Promise.all([
      context.waitForEvent("page"), // here the context is used to wait for the new page as it generates
      await blink_text_locator.click()
   ]);
   console.log(await page2.locator("//p[@class='im-para red']").textContent());
   //After the abpve step as we use 'Page' the control goes back to the first page opened already
   //Choose the User as login profile (radio button), here we are choosing second element
   await page.locator("//span[@class='checkmark']").nth(1).click();
   //Assert if the radio button selected above is checked
   expect(page.locator("//span[@class='checkmark']").nth(1)).toBeChecked();
   //Accept the applicatio pop up
   await page.locator("//button[@id='okayBtn']").click();
   //Accept the terms and conditions checkbox
   await page.locator("//input[@name='terms']").click();
   //Click sign in
   await page.locator("//input[@name='signin']").click();
   //This step is to make PW-JS to wait for the last element to load, which means all the elements below is available
   await page.locator("//h4[@class='card-title']/a").first().waitFor();
   const all_product_names = await page.locator("//h4[@class='card-title']/a").allTextContents();
   console.log(all_product_names);
   // npx playwright test, npx playwright test tests/uiBasics.spec.js, npx playwright test tests/uiBasics.spec.js --debug
   // npx playwright codegen <url>
});