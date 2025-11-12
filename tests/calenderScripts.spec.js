import {test, expect} from "@playwright/test";

test("Calender Basic handlig", async ({page}) => {

    const month = '1';
    const date = '1';
    const year = '2026';
    const expected_date = [date, month, year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator("//div[@class='react-date-picker__inputGroup']").click();
    await page.locator("//button[@class='react-calendar__navigation__label']").click();
    await page.locator("//button[@class='react-calendar__navigation__label']").click();
    await page.getByText(year).click();
    const month_Val = await page.locator("//div[@class='react-calendar__year-view']/div/button").nth(Number(month)-1).textContent();
    await page.locator("//div[@class='react-calendar__year-view']/div/button").nth(Number(month)-1).click();
    await page.locator(`//abbr[contains(@aria-label,'${month_Val}') and text()='${date}']`).click();

    const all_values = await page.locator("//div[@class='react-date-picker__inputGroup']//input[@type='number']");

    //npx playwright test  --ui -> this will get the UI interface to run the test
    for(let i = 0; i < expected_date.length; i++){
       const val = await all_values.nth(i).inputValue();
       expect(val).toEqual(expected_date[i]);
    }
});