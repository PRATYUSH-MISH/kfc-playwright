import { test as setup } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';

export const AUTH_FILE = 'playwright/.auth/user.json';

// Log in once, reuse session in all *.auth.spec.ts tests.
setup('authenticate via OTP', async ({ page }) => {
  await new LoginPage(page).login();
  await page.context().storageState({ path: AUTH_FILE });
});
