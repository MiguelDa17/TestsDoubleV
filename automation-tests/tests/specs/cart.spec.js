import { test } from '@playwright/test';
import { loginAsRegisteredUser } from '../helpers/login.helper.js';
import { LaptopsPage } from '../pages/laptops.page.js';
import { SearchPage } from '../pages/search.page.js';
import { CartPage } from '../pages/cart.page.js';
import { CheckoutPage } from '../pages/checkout.page.js';

test('Flujo completo de carrito y confirmar orden', async ({ page }) => {
  test.setTimeout(50000);

  const laptopsPage = new LaptopsPage(page);
  const searchPage = new SearchPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);


  await loginAsRegisteredUser(page);


  await laptopsPage.navigateToAllLaptops();
  await page.locator('#content').getByText('MacBook Pro', { exact: true }).click();
  await page.getByRole('button', { name: 'Add to Cart' }).click();


  await searchPage.searchProduct('Samsung Galaxy');
  await searchPage.addFirstResultToCart();


  await cartPage.openCart();
  await cartPage.removeNotebook();
  await cartPage.increaseTabletQuantity();


  await page.getByRole('link', { name: 'Checkout', exact: true }).click();
  await checkoutPage.proceedToCheckout();
});
