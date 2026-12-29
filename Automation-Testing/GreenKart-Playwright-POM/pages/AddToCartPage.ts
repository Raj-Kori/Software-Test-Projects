import { Page, Locator, expect } from '@playwright/test';

export class AddToCartPage {
  readonly page: Page;
  readonly cartIcon: Locator;
  readonly proceedToCheckoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartIcon = page.locator('.cart-icon');
    this.proceedToCheckoutBtn = page.getByRole('button', { name: 'PROCEED TO CHECKOUT' });
  }

  async addProduct(productName: string, quantity: number): Promise<void> {
    const card = this.page.locator('.product').filter({
      has: this.page.getByRole('heading', { name: new RegExp(productName, 'i') }),
    }).first();

    await expect(card).toBeVisible();
    await card.locator('input.quantity').fill(String(quantity));
    await card.getByRole('button', { name: 'ADD TO CART' }).click();
  }

  async openCartAndProceedToCheckout(): Promise<void> {
    await this.cartIcon.click();
    await expect(this.proceedToCheckoutBtn).toBeVisible();
    await this.proceedToCheckoutBtn.click();
  }
}
