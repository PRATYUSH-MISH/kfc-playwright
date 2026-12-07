// Internal pages: navigated + asserted. Taken from the site footer/header.
export interface PageCheck {
  name: string;
  path: string;
  /** text/heading expected somewhere on the page (case-insensitive regex) */
  expected: RegExp;
}

export const internalPages: PageCheck[] = [
  { name: 'Home',               path: '/home',                    expected: /order|menu|kfc/i },
  { name: 'Menu',               path: '/menu',                    expected: /menu|category|chicken/i },
  { name: 'Terms & Conditions', path: '/terms-and-conditions',    expected: /terms/i },
  { name: 'Disclaimer',         path: '/about-kfc/disclaimer',    expected: /disclaimer/i },
  { name: 'Caution Notice',     path: '/about-kfc/caution-notice',expected: /caution|notice/i },
  { name: 'About KFC',          path: '/about-kfc',               expected: /about|kfc/i },
  { name: 'KFC Care',           path: '/about-kfc/kfc-care',      expected: /care/i },
  { name: 'Careers',            path: '/about-kfc/careers',       expected: /career|job|join/i },
  { name: 'Our Golden Past',    path: '/about-kfc/our-golden-past',expected: /golden|past|colonel|history/i },
  { name: 'Get Help',           path: '/help',                    expected: /help|support|faq/i },
  { name: 'Contact Us',         path: '/contactus',               expected: /contact/i },
];

// External links: status-checked via HTTP only (no full navigation).
export const externalLinks = [
  { name: 'Privacy Center',  url: 'https://privacy.kfc.co.in/policies' },
  { name: 'Find A KFC',      url: 'https://restaurants.kfc.co.in/' },
  { name: 'KFC Feedback',    url: 'https://feedback.kfcIndia.co.in' },
  { name: 'Nutrition PDF',   url: 'https://about.kfc.co.in/assets/files/nutrition-booklet.pdf' },
  { name: 'Allergen PDF',    url: 'https://assets.ctfassets.net/wtodlh47qxpt/5tvnEe19TgseJSqLSobkcV/f5673188588e62a0c127db1d89705484/Allergen_Info_for_QR_Code.pdf' },
];

// Menu category tiles seen on the home page.
export const menuCategories = [
  'wednesday-special', 'double-chicken-dynamite', 'gold-edition', 'box-meals',
  'variety-buckets', 'chicken-buckets', 'burgers', 'grilled-chicken',
  'rice-bowlz', 'desserts-beverages', 'veg', 'sides-rolls',
];
