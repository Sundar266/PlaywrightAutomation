import { expect } from "@playwright/test";

export class LoginPage {

    constructor(page) {

        this.page = page;
        this.usernameInput = page.locator("//input[@id='userEmail']");
        this.passwordInput = page.locator("//input[@id='userPassword']");
        this.loginButton = page.locator("//input[@id='login']");
        this.signoutButton = page.locator("//i[contains(@class,'sign-out')]/parent::button");

    }

    async launch(url) {
        await this.page.goto(url);
        await this.page.evaluate( () => {
            document.body.style.zoom="80%";
        });
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async validateLogin(){
        await expect(this.signoutButton).toBeVisible();
        console.log(await this.signoutButton.textContent());
    }

}