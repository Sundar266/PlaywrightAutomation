import {test, expect} from './fixtures/pageFixtures.js';

test("All UI Actions: Buttons", async ({page}) => {
    await page.goto("https://demoqa.com/buttons");
    console.log(await page.title());
    await expect(page).toHaveTitle("DEMOQA");
    await page.getByRole('button',{name:'Click Me', exact: true}).click();    
    const text1 = await page.locator('#dynamicClickMessage').textContent();
    expect(text1?.trim()).toEqual('You have done a dynamic click');

    const right_click_btn = await page.getByRole('button',{name:'Right Click Me', exact: true});
    await right_click_btn.click({button: 'right'});
    const text2 = await page.locator('#rightClickMessage').textContent();
    expect(text2?.trim()).toEqual('You have done a right click');

    const double_click_btn = await page.getByRole('button',{name:'Double Click Me', exact: true});
    await double_click_btn.dblclick();
    const text3 = await page.locator('#doubleClickMessage').textContent();
    expect(text3?.trim()).toEqual('You have done a double click');
});