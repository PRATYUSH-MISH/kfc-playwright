import { test, expect } from '@fixtures/test';

// Runs with the saved session from auth.setup.ts (see "authenticated" project).
test.describe('Authenticated session @smoke', () => {
  test('session persists on reload', async ({ page, homePage }) => {
    await homePage.open();
    await expect(page.locator('.sign-in-text', { hasText: /^sign in$/i })).toBeHidden();
    await page.reload();
    await expect(page.locator('.sign-in-text', { hasText: /^sign in$/i })).toBeHidden();
  });

  test('offers are shown without the sign-in prompt card', async ({ homePage, page }) => {
    await homePage.open();
    await expect(page.getByTestId('sign-in-btnid')).toHaveCount(0);
  });
});
