import { Page, Locator, expect } from '@playwright/test';
import { parseAmount } from '../utils/currency';

export class CheckoutPage {
  readonly page: Page;
  readonly cartTable: Locator;
  readonly promoInput: Locator;
  readonly applyPromoBtn: Locator;
  readonly promoInfo: Locator;
  readonly checkoutTotal: Locator;
  readonly placeOrderBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartTable = page.locator('.cartTable');
    this.promoInput = page.getByPlaceholder('Enter promo code');
    this.applyPromoBtn = page.getByRole('button', { name: 'Apply' });
    this.promoInfo = page.locator('.promoInfo');
    this.checkoutTotal = page.locator('.totAmt');
    this.placeOrderBtn = page.getByRole('button', { name: 'Place Order' });
  }

  async verifyProductInTable(productName: string): Promise<void> {
    await expect(this.cartTable).toBeVisible();
    await expect(this.cartTable).toContainText(productName);
  }

  async getTotalAmount(): Promise<number> {
    const rawTotal = await this.checkoutTotal.innerText();
    return parseAmount(rawTotal);
  }

  async applyPromo(promoCode: string): Promise<void> {
    await this.promoInput.fill(promoCode);
    await this.applyPromoBtn.click();
    await expect(this.promoInfo).toBeVisible();
  }

  async proceedToBuy(): Promise<void> {
    await expect(this.placeOrderBtn).toBeVisible();
    await this.placeOrderBtn.click();
  }
}
