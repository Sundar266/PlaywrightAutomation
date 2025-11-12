import { expect } from "@playwright/test";

export class CheckoutPage {

    constructor(page) {
        this.page = page;
        this.cmn_payments_user_details_section = page.locator("//div[@class='details__user']");
        this.checkouttab_btn = page.locator("text=Checkout");
        this.placeOrder_btn = page.locator("text=Place Order ");
        this.success_title = page.locator("//h1[@class='hero-primary']");
        this.mail_address = null;
    }

    async gotoCheckOutTab() {
        await this.checkouttab_btn.click();
    }

    async addCountry(country) {
        this.mail_address = await this.cmn_payments_user_details_section.locator("//div/label").textContent();
        this.cmn_payments_user_details_section.locator("//div/div//input").pressSequentially(country.slice(0, 3), { delay: 150 });
        await this.page.locator(`text='${country}'`).click();
    }

    async placeOrder() {
        await this.placeOrder_btn.click();
    }

    async verifyOrderPlacement() {
        const order_success_text = await this.success_title.textContent();
        expect(order_success_text).toContain("Thankyou for the order");
    }

    async fetchOrderID() {
        const mail_address = this.mail_address;
        const label = await this.page.locator("//table//tr//label").last().textContent();
        const order_id = label.match(/\b[a-z0-9]{1,50}\b/g);;
        console.log("The Order ID: " + order_id);
        return { order_id , mail_address };
    }

}