import { test } from '@playwright/test';
import { RegisterPage } from '../pages/register.page.js';

test.describe('Registro de usuario en Your Store', () => {
  test('Debería registrar un nuevo usuario exitosamente', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.navigate();
    await registerPage.registerUser();
  });
});
