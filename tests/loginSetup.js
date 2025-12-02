import { chromium, expect } from "@playwright/test";
import fs from "fs";
// Read JSON manually (ESM Safe)
const testData = JSON.parse(
  fs.readFileSync("tests/testData.json", "utf-8")
);

const login_setup = async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(testData.url);
  await page.locator("//input[@id='userEmail']").fill(testData.username);
  await page.locator("//input[@id='userPassword']").fill(testData.password);
  await page.locator("//input[@id='login']").click();

  await expect(page.locator("//i[contains(@class,'sign-out')]/parent::button")).toBeVisible();

  await context.storageState({ path: "storageState.json" });
  await browser.close();

};

login_setup();