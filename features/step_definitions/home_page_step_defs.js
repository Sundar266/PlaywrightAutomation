import { Given, When, Then } from "@cucumber/cucumber";
import { HomePage } from "../../pages/LoginPage.js";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const testData = require("../../tests/testData.json");

let homepage;

Given("User is in the application home page", async function () {
   await this.page.goto(testData.url);
});

When("User adds a desired product by clicking add button", async function () {
  homepage = new HomePage(this.page);
  await homepage.addProduct(testData.product);
});

Then(
  "User should be able to see the product has been added successfully", async function () {
    await homepage.validateProductAddition();
  }
);

When(
  "User adds all desired product by clicking respective add buttons", async function () {

  }
);

Then(
  "User should be able to see all the products have been added successfully",  async function () {
    
  }
);
