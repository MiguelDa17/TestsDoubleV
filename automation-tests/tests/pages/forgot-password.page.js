// @ts-nocheck
import { expect } from '@playwright/test';

export class ForgotPasswordPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToForgotPassword() {
    await this.page.goto('https://opencart.abstracta.us/');


    await this.page.getByRole('link', { name: ' My Account' }).click();
    await this.page.getByRole('link', { name: 'Login' }).click();


    await this.page.locator('#content').getByRole('link', { name: 'Forgotten Password' }).click();
    await expect(this.page).toHaveURL(/route=account\/forgotten/);
  }

  async requestPasswordReset(email) {

    await this.page.getByRole('textbox', { name: '* E-Mail Address' }).fill(email);


    await this.page.getByRole('button', { name: 'Continue' }).click();


    await expect(
      this.page.getByText('An email with a confirmation link has been sent')
    ).toBeVisible();
  }
}
