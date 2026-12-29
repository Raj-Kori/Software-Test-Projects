import { test, expect } from '@playwright/test';
import { BrowserLaunchPage } from '../pages/BrowserLaunchPage';
import { ProductSearchPage } from '../pages/ProductSearchPage';
import { AddToCartPage } from '../pages/AddToCartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ProceedToBuyPage } from '../pages/ProceedToBuyPage';
import { GREENKART_CASES } from '../data/cart.data';
import { expectedLineTotal } from '../utils/currency';

test.describe('GreenKart module-wise journey', () => {
  test('GK-E2E-001: launch -> search -> add to cart -> checkout -> proceed to buy', async ({ page }) => {
    const data = GREENKART_CASES.fullJourney;

    const launchPage = new BrowserLaunchPage(page);
    const searchPage = new ProductSearchPage(page);
    const addToCartPage = new AddToCartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const proceedToBuyPage = new ProceedToBuyPage(page);

    await launchPage.launch();
    await searchPage.search(data.productName);

    const unitPrice = await searchPage.getUnitPrice(data.productName);
    const expectedTotal = expectedLineTotal(unitPrice, data.quantity);

    await addToCartPage.addProduct(data.productName, data.quantity);
    await addToCartPage.openCartAndProceedToCheckout();

    await checkoutPage.verifyProductInTable(data.productName);
    expect(await checkoutPage.getTotalAmount()).toBe(expectedTotal);

    await checkoutPage.proceedToBuy();
    await proceedToBuyPage.completePurchase(data.country);

    await expect(page.locator('body')).toContainText(/thank you/i);
  });
});
