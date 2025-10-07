import { test } from '@playwright/test';
import { loginAsRegisteredUser } from '../helpers/login.helper.js';
import { LaptopsPage } from '../pages/laptops.page.js';

test.describe('Laptops & Notebooks', () => {
  test('Debería navegar y mostrar todas las laptops correctamente', async ({ page }) => {

    await loginAsRegisteredUser(page);

    const laptopsPage = new LaptopsPage(page);
    await laptopsPage.navigateToAllLaptops();
    await laptopsPage.selectFirstLaptop();
  });
});
