import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly signIn = this.page.getByRole('button', { name: 'Sign in' })
  readonly startOrder = this.page.getByRole('button', { name: 'Start Order' })
 readonly categoryTiles = this.page.locator(
  ".featured-categories__grid .category-card"
);
  readonly footer = this.page.locator('footer.app-footer')
  readonly cart = this.page.locator('.header-cart-wrap svg.basket');
  readonly offersSection = this.page.locator(
  ".offer-slider.offer-slider--fade"
);
  constructor(page: Page) { super(page); }

  async open() {
    await this.goto('/home');
    await expect(this.startOrder).toBeVisible();
  }

  footerLink(name: string) {
    return this.footer.getByRole('link', { name, exact: false }).first();
  }
}
