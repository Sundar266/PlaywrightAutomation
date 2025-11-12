import { expect } from "@playwright/test";

export class OrdersPage {

    constructor(page) {
        this.page = page;
        this.order_tab_btn = page.locator("button:has-text('ORDERS')");
        this.view_orders_btn = page.locator("//div[contains(text(),'View Orders')]");
    }

    async openOrders() {
        await this.order_tab_btn.click();
    }

    async verifyOrderPresence(order_id) {
        for (const order of order_id) {
            const order_row = await this.page.locator(`//tbody//tr//th[contains(text(),'${order}')]`);
            expect(await order_row.isVisible()).toBeTruthy;
            await order_row.locator("xpath=following-sibling::td/button[contains(text(),'View')]").click();
            expect(await this.page.locator("//div[contains(text(),' order summary ')]")).toBeTruthy();
            await this.view_orders_btn.click();
        }
    }
}