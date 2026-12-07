import { test, expect } from '@fixtures/test';

// Click-through navigation (verifies the links, not just the destinations).
const footerNav: Array<{ link: string; url: RegExp }> = [
  { link: 'Terms and Conditions', url: /terms-and-conditions/ },
  { link: 'Disclaimer',           url: /disclaimer/ },
  { link: 'Caution Notice',       url: /caution-notice/ },
  { link: 'About KFC',            url: /about-kfc$/ },
  { link: 'KFC Care',             url: /kfc-care/ },
  { link: 'Careers',              url: /careers/ },
  { link: 'Our Golden Past',      url: /our-golden-past/ },
  { link: 'Get Help',             url: /\/help/ },
  { link: 'Contact Us',           url: /contactus/ },
];

test.describe('Footer navigation @smoke', () => {
  for (const { link, url } of footerNav) {
    test(`footer link "${link}" navigates correctly`, async ({ page, homePage }) => {
      await homePage.open();
      const el = homePage.footerLink(link);
      await el.scrollIntoViewIfNeeded();
      await el.click();
      await expect(page).toHaveURL(url);
      await homePage.expectNoErrorPage();
    });
  }
});
