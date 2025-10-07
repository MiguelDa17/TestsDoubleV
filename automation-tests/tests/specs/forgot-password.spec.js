import { test } from '@playwright/test';
import fs from 'fs';
import { ForgotPasswordPage } from '../pages/forgot-password.page.js';

test.describe('Restablecimiento de contraseña en Your Store', () => {
  test('Debería permitir solicitar el restablecimiento de contraseña con un correo registrado', async ({ page }) => {
    const forgotPasswordPage = new ForgotPasswordPage(page);


    const userData = JSON.parse(fs.readFileSync('tests/data/lastUser.json', 'utf-8'));
    const registeredEmail = userData.email;

    await forgotPasswordPage.navigateToForgotPassword();
    await forgotPasswordPage.requestPasswordReset(registeredEmail);
  });
});
