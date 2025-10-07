import { expect } from '@playwright/test';

export class LaptopsPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToAllLaptops() {
    await this.page.goto('https://opencart.abstracta.us/');
    await this.page.getByRole('link', { name: 'Laptops & Notebooks' }).hover();
    await this.page.getByRole('link', { name: 'Show All Laptops & Notebooks' }).click();

    await expect(this.page.getByRole('heading', { name: 'Laptops & Notebooks' })).toBeVisible();
  }

  async selectFirstLaptop() {
    
    await this.page.locator('.product-thumb').first().locator('a:visible').first().click();
    await expect(this.page.getByRole('link', { name: 'Description' })).toBeVisible();
  }
}
