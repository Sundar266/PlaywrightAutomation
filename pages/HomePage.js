import { expect } from "@playwright/test";

export class HomePage {

    constructor(page) {
        this.page = page;
        this.load_check_element = page.locator("//div[@class='card-body']//h5");
        this.cart_button = page.locator("//i[contains(@class,'shopping-cart')]/parent::button").first();
    }

    async addProduct(product) {
        await this.load_check_element.last().waitFor();
        // If product is array use as it is, else convert it into an array and then use it
        const productList = Array.isArray(product) ? product : [product];
        for (const p of productList){
                await this.page.locator(`//b[contains(text(),'${p}')]/ancestor::div[@class='card-body']`).locator("button:has-text(' Add To Cart')").click();
        }     
        expect(await this.cart_button.isEnabled()).toBeTruthy();
        await this.cart_button.click();
    }

    async validateProductAddition() {
        expect(await this.page.locator("//h1[contains(text(),'My Cart')]").isVisible()).toBeTruthy();
    }
}