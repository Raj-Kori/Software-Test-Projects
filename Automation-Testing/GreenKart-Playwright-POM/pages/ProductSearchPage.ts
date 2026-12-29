import { Page, Locator, expect } from '@playwright/test';
import { parseAmount } from '../utils/currency';

export class ProductSearchPage {
  readonly page: Page;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Search for Vegetables and Fruits');
  }

  productCard(productName: string): Locator {
    return this.page.locator('.product').filter({
      has: this.page.getByRole('heading', { name: new RegExp(productName, 'i') }),
    });
  }

  async search(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await expect(this.productCard(productName).first()).toBeVisible();
  }

  async getUnitPrice(productName: string): Promise<number> {
    const rawPrice = await this.productCard(productName).first().locator('.product-price').innerText();
    return parseAmount(rawPrice);
  }
}
