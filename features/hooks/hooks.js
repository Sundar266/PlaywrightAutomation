import {  Before, After, BeforeAll, AfterAll, setWorldConstructor, setDefaultTimeout} from "@cucumber/cucumber";
import { chromium, firefox } from "@playwright/test";
import fs from "fs";

setDefaultTimeout(60 * 1000);

let browser; // Define the browser variable globally
const configPath = "./tests/config.json";
let runtime_config = { browser: "chromium", headless: false };

// Load the config file and fetch the properties from there ad store in a variable
if (fs.existsSync(configPath)) {
  const predetermined_config = JSON.parse(fs.readFileSync(configPath));
  // this step check if value is in config file, merge with runtime config mentioned and update the variable with all values combined
  runtime_config = { ...predetermined_config, ...runtime_config };
}

// For shared resources among the scenarios
class CustomWorld {
  constructor() {
    this.context = null;
    this.page = null;
  }
}
setWorldConstructor(CustomWorld);

async function launchBrowser(browserName, headless) {
  switch (browserName.toLowerCase()) {
    case "chromium":
      return await chromium.launch({ headless });
    case "firefox":
      return await firefox.launch({ headless });
    default:
      return await chromium.launch({ headless });
  }
}

BeforeAll(async function () {
  if(!browser){
  console.log(`Launching browser: ${process.env.BROWSER || runtime_config.browser}`);
  browser = await launchBrowser(
    process.env.BROWSER || runtime_config.browser,
    runtime_config.headless
  );
}
});

Before(async function () {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

Before({ tags: "@LoggedIn" }, async function () {
  this.context = await browser.newContext({  storageState: "storageState.json"  });
  this.page = await this.context.newPage();
});

After( async function (){
  if(this.context){
    await this.context.close();
  }
});

AfterAll(async function () {
  if(browser){
    console.log("Closing browser");
  await browser.close();}
});
