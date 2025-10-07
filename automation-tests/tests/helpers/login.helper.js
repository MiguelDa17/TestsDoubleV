import fs from 'fs';
import path from 'path';
import { LoginPage } from '../pages/login.page.js';

export async function loginAsRegisteredUser(page) {
  // 📁 Ruta segura al archivo lastUser.json
  const userDataPath = path.resolve('tests/data/lastUser.json');

  // 📄 Leer el archivo con los datos del último usuario registrado
  const userData = JSON.parse(fs.readFileSync(userDataPath, 'utf-8'));

  // 🔐 Iniciar sesión con ese usuario
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.loginUser(userData.email, userData.password);

  return userData;
}
