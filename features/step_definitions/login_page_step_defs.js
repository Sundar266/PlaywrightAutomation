import { Given, When, Then } from "@cucumber/cucumber";
import { LoginPage } from "../../pages/LoginPage.js";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const testData = require("../../tests/testData.json");

let loginPage;

Given("User is in the application login page", async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.launch(testData.url);
});

When("User provides the corret username and password and click login button", async function () {
   // If the feature file step gives empty strings, fallback to testData.json
   await loginPage.login(testData.username, testData.password);
});

When("User provides invalid username {string} and password {string}", async function (username, password) {
   // If the feature file step gives empty strings, fallback to testData.json
   await loginPage.login(username || testData.username, password || testData.password);
});

Then("User should be landing inside the application home page", async function () {
  await loginPage.validateLogin();
});

Then("User should see a login error message", async function () {
   const errorMessage = this.page.locator("//div[contains(text(), 'Incorrect email or password')]");
   await expect(errorMessage).toBeVisible();
   console.log(await errorMessage.textContent());
});
