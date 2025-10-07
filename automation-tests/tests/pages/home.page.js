import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://opencart.abstracta.us/');
    await expect(this.page.getByRole('link', { name: 'Your Store' })).toBeVisible();
  }

  async navigateToLaptops() {
    await this.page.getByRole('link', { name: 'Laptops & Notebooks' }).hover();
    await this.page.getByRole('link', { name: 'Show All Laptops & Notebooks' }).click();
    await expect(this.page.getByRole('heading', { name: 'Laptops & Notebooks' })).toBeVisible();
  }

  async goToCart() {
    await this.page.getByRole('link', { name: 'Shopping Cart' }).click();
    await expect(this.page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
  }

  async searchProduct(productName) {
    await this.page.getByPlaceholder('Search').fill(productName);
    await this.page.getByRole('button', { name: 'Search' }).click();
    await expect(this.page.getByText(productName)).toBeVisible();
  }
}
