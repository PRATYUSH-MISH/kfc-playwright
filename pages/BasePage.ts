import { Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.dismissOverlays();
  }

  /** Cookie / location banners must never break a test. */
  async dismissOverlays() {
    const accept = this.page.getByRole('button', { name: /accept|got it|allow all|close/i }).first();
    if (await accept.isVisible({ timeout: 1500 }).catch(() => false)) {
      await accept.click().catch(() => undefined);
    }
  }

  async expectNoErrorPage() {
    await expect(this.page.locator('body')).not.toContainText(/404|page not found|something went wrong|access denied/i);
  }
}
