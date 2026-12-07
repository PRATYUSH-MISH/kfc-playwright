import { test, expect } from '@playwright/test';
import { externalLinks } from '@data/urls';

// External sites: cheap HTTP check; we do not own their UI.
test.describe('External links @smoke', () => {
  for (const l of externalLinks) {
    test(`${l.name} is reachable`, async ({ request }) => {
      const res = await request.get(l.url, { timeout: 30_000, maxRedirects: 5 });
      expect(res.status(), `${l.url}`).toBeLessThan(400);
    });
  }
});
