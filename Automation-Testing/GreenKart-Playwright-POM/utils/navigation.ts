import { Page, Locator, expect } from '@playwright/test';

export async function openUrlAndVerify(page: Page, url: string, readyLocator: Locator): Promise<void> {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await expect(readyLocator).toBeVisible();
}
