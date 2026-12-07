import { test, expect } from '@fixtures/test';
import { menuCategories } from '@data/urls';

test.describe('Menu categories @smoke', () => {
  for (const slug of menuCategories) {
    test(`/menu/${slug} loads`, async ({ page }) => {
      const res = await page.goto(`/menu/${slug}`, { waitUntil: 'domcontentloaded' });
      expect(res?.status()).toBeLessThan(400);
      await expect(page.locator('body')).not.toContainText(/page not found|something went wrong/i);
      await expect(page.getByTestId('footer-component')).toBeVisible({ timeout: 20_000 });
    });
  }
});
