import { test, expect } from '@fixtures/test';

test.describe('Home page @smoke', () => {
  test.beforeEach(async ({ homePage }) => { await homePage.open(); });

  test('loads with title, start order and sign in', async ({ page, homePage }) => {
    await expect(page).toHaveTitle(/KFC/i);
    await expect(homePage.startOrder).toBeVisible();
    await expect(homePage.signIn).toBeVisible();
    await expect(homePage.cart).toBeVisible();
  });

//   test('shows menu category tiles', async ({ homePage }) => {
//   const count = await homePage.categoryTiles.count();

//   expect(count).toBeGreaterThan(5);

//   for (let i = 0; i < count; i++) {
//     await expect(homePage.categoryTiles.nth(i)).toBeVisible();
//   }
// });

  // test('shows promos / offers section', async ({ homePage
  //  }) => {
  //   await expect(homePage.offersSection).toBeVisible();
  // });

  // test('footer renders with legal, support and app links', async ({ homePage }) => {
  //   await homePage.footer.scrollIntoViewIfNeeded();
  //   await expect(homePage.footer).toBeVisible();
  // });
});
