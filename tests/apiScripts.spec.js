import {test, expect, request} from "@playwright/test";
const login_url = "https://rahulshettyacademy.com/api/ecom/auth/login";
const login_request = {userEmail:"sundarsnipes@gmail.com",userPassword:"Sundar@12345"};
let token;

//Like Before class
test.beforeAll(async () => {
    const api_context = await request.newContext();
    const response = await api_context.post(login_url, {data: login_request} );
    console.log(response);
    expect(await response.ok()).toBeTruthy();
    const login_json = response.json();
    token = login_json.token;
    console.log(token);
});

test( "Login using api script", async ({page}) => {
 
    // Token is a key present in the Network -> application -> local strge
    await page.addInitScript( (x) => {  window.localStorage.setItem('token', x); }, token);
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
    console.log(page.title());

});