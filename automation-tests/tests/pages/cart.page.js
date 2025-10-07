import { expect } from '@playwright/test';

export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async openCart() {
    await this.page.goto('https://opencart.abstracta.us/index.php?route=checkout/cart');
    await this.page.waitForSelector('#content', { timeout: 7000 });

    const title = await this.page.locator('#content h1').textContent();
    expect(title.trim()).toMatch(/Shopping Cart|Use Gift Certificate/);
  }

  async removeNotebook() {
    const removeButton = this.page.getByRole('button', { name: '' }).first();

    await removeButton.waitFor({ state: 'visible', timeout: 7000 });
    await removeButton.click({ force: true });


    await this.page.waitForLoadState('networkidle');
  }

  async increaseTabletQuantity() {

    const row = this.page.locator("//a[normalize-space(text())='Samsung Galaxy Tab 10.1']/ancestor::tr");


    const quantityInput = row.locator('input[name^="quantity["]');
    await quantityInput.waitFor({ state: 'visible', timeout: 7000 });


    await quantityInput.click({ clickCount: 3 });
    await this.page.keyboard.press('Backspace'); 
    await quantityInput.fill('2'); 


    await expect(quantityInput).toHaveValue('2');


    const checkoutLink = this.page.getByRole('link', { name: 'Checkout', exact: true });
    await checkoutLink.waitFor({ state: 'visible', timeout: 7000 });
    await checkoutLink.click();


    await expect(this.page).toHaveURL(/route=checkout\/checkout/);
  }
}
