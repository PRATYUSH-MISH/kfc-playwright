import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { env } from '@utils/env';

/**
 * OTP login. Locators are intentionally tolerant (role/placeholder/type based)
 * because the UAT modal DOM was not available. Verify once with
 * `npx playwright codegen` or the Playwright MCP and tighten them.
 */
export class LoginPage extends BasePage {
  readonly openSignIn = this.page.getByRole('button', { name: 'Sign in' });
  readonly phoneInput = this.
   page.getByRole('textbox', { name: 'Phone Number*' });
  readonly emailInput = this.page.locator('input[type="email"], input[name*="email" i]').first();
  readonly continueBtn = this.page.getByRole('button', { name: 'Send Me a Code' });
  readonly otpInputs = this.page.locator('input.auth-otp-digit');
readonly submitBtn = this.page.getByRole('button', { name: 'Submit' });
  constructor(page: Page) { super(page); }

  async open() {
    await this.goto('/home');
    await this.openSignIn.click();
    await expect(this.phoneInput).toBeVisible();
  }

  async enterPhone(phone = env.phone) {
    await this.phoneInput.fill(phone);
    await this.continueBtn.first().click();
  }

  // async enterOtp() {
  //   await expect(this.otpInputs.first()).toBeVisible();
  //   for (let i = 0; i < env.otp.length; i++) {
  //     await this.otpInputs.nth(i).fill(env.otp[i]);
  //   }
  //   await this.continueBtn.first().click();
  // }
  async enterOtp() {
    const otp = env.otp;
    await expect(this.otpInputs.first()).toBeVisible();
    for (let i = 0; i < otp.length; i++) {
        await this.otpInputs.nth(i).fill(otp[i]);
    }
    await this.submitBtn.click();
}

  /** First-time numbers may be asked for name/email. */
  async fillEmailIfAsked(email = env.email) {
    if (await this.emailInput.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.emailInput.fill(email);
      await this.continueBtn.click();
    }
  }

  async login() {
    await this.open();
    await this.enterPhone();
    await this.enterOtp();
    await this.fillEmailIfAsked();
    await this.expectLoggedIn();
  }

  async expectLoggedIn() {
    // Header shows "Sign In" for guests; it must disappear after login.
    await expect(this.page.locator('.sign-in-text', { hasText: /^sign in$/i })).toBeHidden({ timeout: 20_000 });
  }
}
