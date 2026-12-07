import { test, expect } from '@fixtures/test';
import { internalPages } from '@data/urls';

// One generated test per URL: status, no error page, no console crash, expected content.
test.describe('Static & informational pages @smoke', () => {
  for (const p of internalPages) {
    test(`${p.name} (${p.path}) loads`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on('pageerror', (e) => pageErrors.push(e.message));

      const response = await page.goto(p.path, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `HTTP status for ${p.path}`).toBeLessThan(400);

      await expect(page.locator('body')).toContainText(p.expected, { timeout: 15_000 });
      await expect(page.locator('body')).not.toContainText(/page not found|something went wrong|access denied/i);
      await expect(page.getByTestId('footer-component')).toBeVisible();
      expect(pageErrors, 'uncaught JS errors').toEqual([]);
    });
  }
});
