import { expect } from '@playwright/test';


export class CheckoutPage {
  constructor(page) {
    this.page = page;
  }
  

  async proceedToCheckout() {
    //Verificar que estamos en Checkout 
    await expect(this.page).toHaveURL(/route=checkout\/checkout/);
    await expect(this.page.locator('#content')).toBeVisible({ timeout: 10000 });

    //Billing Details
    await this.page.waitForTimeout(3000);

    const billingForm = this.page.locator('#collapse-payment-address input[name="firstname"]');

    if (!(await billingForm.isVisible())) {
      const newAddressOption = this.page.getByText('I want to use a new address');
      await newAddressOption.waitFor({ state: 'visible', timeout: 8000 });
      await newAddressOption.click({ force: true });
      await this.page.waitForTimeout(2000);
    }

    await this.page.getByRole('textbox', { name: '* First Name' }).fill('Miguel');
    await this.page.getByRole('textbox', { name: '* Last Name' }).fill('Davila');
    await this.page.getByRole('textbox', { name: 'Company' }).fill('Double V');
    await this.page.getByRole('textbox', { name: '* Address' }).fill('Calle 9 # 20A-144');
    await this.page.getByPlaceholder('City').fill('Yumbo Valle');
    await this.page.getByRole('textbox', { name: '* Post Code' }).fill('778800');
    await this.page.getByLabel('Country').selectOption({ label: 'Colombia' });
    await this.page.waitForTimeout(1000);
    await this.page.getByLabel('Region / State').selectOption({ label: 'Valle del Cauca' });
    await this.page.locator('#button-payment-address').click();

    //Delivery Details 
    await this.page.waitForTimeout(3000);
    const deliverySelect = this.page.locator('#collapse-shipping-address select[name="address_id"]');
    await deliverySelect.waitFor({ state: 'visible', timeout: 10000 });

    await deliverySelect.click({ force: true });
    await this.page.waitForTimeout(2000);

    const options = await this.page.$$eval(
      '#collapse-shipping-address select[name="address_id"] option',
      (opts) => opts.map((o) => o.value)
    );

    if (options.length === 0) {
      await this.page.reload();
      await this.page.waitForTimeout(4000);
      await deliverySelect.waitFor({ state: 'visible', timeout: 8000 });
    }

    if (options.includes('31100')) {
      await deliverySelect.selectOption('31100');
    } else {
      await deliverySelect.selectOption(options[1] || options[0]);
    }

    await this.page.waitForTimeout(1500);
    await this.page.locator('#button-shipping-address').click();

    await expect(this.page.locator('#collapse-shipping-method')).toBeVisible({ timeout: 10000 });

    // Delivery Method 
    await this.page.waitForTimeout(2000);
    const commentBox = this.page.locator('textarea[name="comment"]');
    await commentBox.waitFor({ state: 'visible', timeout: 10000 });
    await commentBox.fill('Esto es una prueba técnica de Double V');
    await this.page.getByRole('button', { name: 'Continue' }).click();

    //Payment Method 
    await this.page.waitForTimeout(2000);
    await this.page.getByRole('checkbox').check();
    await this.page.getByRole('button', { name: 'Continue' }).click();

    //Confirmar orden 
    const confirmButton = this.page.getByRole('button', { name: 'Confirm Order' });
    await confirmButton.waitFor({ state: 'visible', timeout: 15000 });
    await confirmButton.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(1000);

    try {
      await confirmButton.click({ force: true, timeout: 5000 });
    } catch {
      await this.page.evaluate(() => {
        document.querySelector('button[title="Confirm Order"]')?.click();
      });
    }

    //Validar éxito 
    await Promise.race([
      this.page.waitForURL(/success/, { timeout: 20000 }).catch(() => {}),
      this.page.getByRole('heading', { name: 'Your order has been placed!' }).waitFor({ timeout: 20000 }).catch(() => {}),
    ]);

    await expect(
      this.page.getByRole('heading', { name: 'Your order has been placed!' })
    ).toBeVisible({ timeout: 5000 });
  }
}
