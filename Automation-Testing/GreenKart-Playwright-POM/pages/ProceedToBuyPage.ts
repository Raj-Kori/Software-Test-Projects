import { Page, Locator, expect } from '@playwright/test';

export class ProceedToBuyPage {
  readonly page: Page;
  readonly countrySelect: Locator;
  readonly agreeTermsCheckbox: Locator;
  readonly proceedBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.countrySelect = page.locator('select');
    this.agreeTermsCheckbox = page.locator('.chkAgree');
    this.proceedBtn = page.getByRole('button', { name: 'Proceed' });
  }

  async completePurchase(country: string): Promise<void> {
    await expect(this.countrySelect).toBeVisible();
    await this.countrySelect.selectOption(country);
    await this.agreeTermsCheckbox.check();
    await this.proceedBtn.click();
  }
}
