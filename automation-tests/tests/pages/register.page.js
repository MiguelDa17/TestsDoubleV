import { expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class RegisterPage {
  constructor(page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('https://opencart.abstracta.us/');
    await this.page.getByRole('link', { name: ' My Account' }).click();
    await this.page.getByRole('link', { name: 'Register' }).click();
    await expect(this.page).toHaveURL(/route=account\/register/);
  }

  async registerUser() {
    const randomEmail = `user_${Date.now()}@testmail.com`;

    await this.page.getByLabel('First Name').fill('QAUser');
    await this.page.getByLabel('Last Name').fill('Tester');
    await this.page.getByLabel('E-Mail').fill(randomEmail);
    await this.page.getByLabel('Telephone').fill('123456789');
    await this.page.getByRole('textbox', { name: '* Password', exact: true }).fill('123456');
    await this.page.getByRole('textbox', { name: '* Password Confirm' }).fill('123456');
    await this.page.getByRole('checkbox').click();
    await this.page.getByRole('button', { name: 'Continue' }).click();

    await expect(this.page.getByRole('heading', { name: 'Account', exact: true })).toBeVisible();


    const dataDir = path.resolve('tests/data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const filePath = path.join(dataDir, 'lastUser.json');
    fs.writeFileSync(filePath, JSON.stringify({ email: randomEmail, password: '123456' }, null, 2));

    console.log(`Usuario generado: ${randomEmail}`);
  }
}
