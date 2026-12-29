import { Page, Locator } from '@playwright/test';
import { openUrlAndVerify } from '../utils/navigation';

export const GREENKART_URL = 'https://rahulshettyacademy.com/seleniumPractise/#/';

export class BrowserLaunchPage {
  readonly page: Page;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Search for Vegetables and Fruits');
  }

  async launch(url: string = GREENKART_URL): Promise<void> {
    await openUrlAndVerify(this.page, url, this.searchInput);
  }
}
