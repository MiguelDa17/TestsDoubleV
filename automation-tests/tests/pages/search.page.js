import { expect } from '@playwright/test';

export class SearchPage {
  constructor(page) {
    this.page = page;
  }

  async searchProduct(productName) {
    await this.page.getByPlaceholder('Search').fill(productName);
    

    await this.page.locator('button.btn.btn-default.btn-lg').click();


    await this.page.waitForSelector('.product-thumb', { timeout: 10000 });
  }

  async addFirstResultToCart() {
    await this.page.locator('.product-thumb').first().getByRole('button', { name: 'Add to Cart' }).click();
  }
}