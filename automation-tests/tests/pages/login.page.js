import { expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://opencart.abstracta.us/');
    await this.page.getByRole('link', { name: ' My Account' }).click();
    await this.page.getByRole('link', { name: 'Login' }).click();
  }

  async loginUser() {

    const userFile = path.resolve('tests/data/lastUser.json');
    if (!fs.existsSync(userFile)) {
      throw new Error('No se encontró el archivo de usuario (lastUser.json). Ejecuta primero el registro.');
    }

    const { email, password } = JSON.parse(fs.readFileSync(userFile, 'utf8'));


    await this.page.getByLabel('E-Mail Address').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();

    console.log(`Login exitoso con: ${email}`);
  }
}
