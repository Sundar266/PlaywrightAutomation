import {test, expect} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { OrdersPage } from "../pages/OrdersPage";
import testData from "../tests/testData.json" assert { type: "json" };

test('E2E UI Script Test' , async ({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    //Create Login page obj and login
    const loginPage = new LoginPage(page);
    await loginPage.launch(testData.url);
    await loginPage.login(testData.username, testData.password);
    await loginPage.validateLogin();

    //Create Home page obj and add a product
    const homePage = new HomePage(page);
    await homePage.addProduct(testData.product);
    await homePage.validateProductAddition();

    //Navigate to the Checkout tab
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.gotoCheckOutTab();
    await checkoutPage.addCountry(testData.country);
    await checkoutPage.placeOrder();
    await checkoutPage.verifyOrderPlacement();
    const { order_id , mail_address } = await checkoutPage.fetchOrderID();
            
    //Navigate to the orders tab
    const ordersPage = new OrdersPage(page);
    await ordersPage.openOrders();
    await ordersPage.verifyOrderPresence(order_id)
});