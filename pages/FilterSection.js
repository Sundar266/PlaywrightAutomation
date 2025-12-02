import { expect } from "@playwright/test";

export class FilterSection{

    constructor(page){
        this.page = page;
        this.product_search_box = page.locator("//*[@id='sidebar']//input[@name='search']");
        this.categories_section = page,locator("//*[@id='sidebar']//*[(text()='Categories')]");        
    }

    async chooseCategory(category){
        const l_category = category.toLowerCase();
        const checkbox = await this.categories_section.locator(`//label[text()='${l_category}']//preceding-sibling::input`).last().click();
        await expect(checkbox).toBeChecked();
    }

    async chooseProduct(product){
        const l_product = product.toLowerCase();
        this.productAfterFilter = await this.page.locator(`//*[@id='products']//*[text()='${l_product}']`);
    }

    async viewFilteredProduct(){
        await this.productAfterFilter.locator("//ancestor::div[@class='card-body']//*[contains(text(),'View')]").click();
    }
}