import { test, expect } from '@fixtures/test';
import { env } from '@utils/env';

// Guest context: exercises the real OTP flow end to end.
test.describe('Login (OTP) @smoke @auth', () => {
  test('sign in modal opens with phone field', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.phoneInput).toBeVisible();
  });

  test('rejects an invalid phone number', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.phoneInput.fill('1234567890');
    const btn = loginPage.continueBtn.first();
    const disabled = await btn.isDisabled().catch(() => false);
    if (!disabled) await btn.click();
    await expect(page.locator('.sign-in-text', { hasText: /^sign in$/i })).toBeVisible();
    await expect(loginPage.otpInputs.first()).toBeHidden();
  });

  test('valid phone + OTP 3487 logs the user in', async ({ loginPage }) => {
    test.info().annotations.push({ type: 'phone', description: env.phone });
    await loginPage.login();
  });
});
