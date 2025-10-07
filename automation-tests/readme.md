## Automatización E2E - Your Store

Automatización de pruebas end-to-end del e-commerce Your Store,desarrollada con Playwright siguiendo el patrón de diseño Page Object Model (POM).
El objetivo principal es validar los flujos críticos de registro, autenticación y proceso completo de compra en el sitio.

## Instalación

## Clonar el repositorio:

git clone https://github.com/MiguelDa17/TestsDoubleV.git
cd automation-tests


## Instala dependencias:

npm install


Instala los navegadores requeridos por Playwright:

npx playwright install

## Estructura del Proyecto
automation-tests/
│
├── node_modules/
│
├── playwright-report/              # Reporte HTML de ejecución
│   ├── data/
│   └── index.html
│
├── test-results/                   # Evidencias (screenshots, videos)
│   └── specs-cart-Flujo-completo...
│
├── tests/
│   ├── data/
│   │   └── lastUser.json           # Almacena el último usuario registrado
│   │
│   ├── helpers/
│   │   └── login.helper.js         # Reutiliza sesiones de login
│   │
│   ├── pages/                      # Page Object Model (POM)
│   │   ├── cart.page.js
│   │   ├── checkout.page.js
│   │   ├── forgot-password.page.js
│   │   ├── home.page.js
│   │   ├── laptops.page.js
│   │   ├── login.page.js
│   │   ├── register.page.js
│   │   └── search.page.js
│   │
│   └── specs/                      # Casos de prueba
│       ├── cart.spec.js
│       ├── forgot-password.spec.js
│       ├── laptops.spec.js
│       ├── login.spec.js
│       └── register.spec.js
│
├── playwright.config.ts            # Configuración de Playwright
├── package.json
├── package-lock.json
└── README.md

## Ejecución de Pruebas
Ejecutar todas las pruebas
npx playwright test

## Ejecutar una prueba específica
npx playwright test tests/specs/cart.spec.js

## Ejecutar con reporte HTML
npx playwright test --reporter=html


## Para abrir el reporte:

npx playwright show-report

## Escenarios Automatizados
Autenticación

Registro de nuevo usuario
Completa el formulario de registro y valida la creación exitosa del usuario.

Inicio de sesión
Inicia sesión con el usuario creado.

Recuperación de contraseña
Valida el flujo de “Forgot Password” y el mensaje de confirmación.

## Flujo de compra completo

Accede a Laptops & Notebooks → Show all

Agrega una MacBook Pro al carrito.

Usa la barra de búsqueda para encontrar Samsung Galaxy Tab 10.1 y agrégala.

Elimina la MacBook Pro del carrito.

Incrementa la cantidad de la Samsung Galaxy Tab a “2”.

Procede al checkout llenando:

Billing Details

Delivery Details (seleccionando dirección existente)

Delivery Method (agregando comentario)

Payment Method (aceptando términos)

Confirm Order

Valida el mensaje final de confirmación de pedido.

## Buenas Prácticas Implementadas

Patrón Page Object Model (POM) para escalabilidad y mantenimiento.

Uso de selectores semánticos (getByRole, getByLabel, getByText, getByPlaceholder).

Validaciones robustas con expect() de Playwright.

Esperas explícitas (waitForTimeout, toBeVisible) solo cuando es necesario.

Datos dinámicos persistidos en tests/data/lastUser.json.

Helpers reutilizables (login.helper.js).

## Reportes y Evidencias

Reporte HTML generado automáticamente:

playwright-report/index.html


Screenshots y videos disponibles en:
comando a usar npx playwright test --reporter=html --project=chromium --trace on
test-results/


Se incluyen capturas de pasos críticos del flujo de compra.

## Ejemplo de Ejecución Visual

Para observar la ejecución paso a paso:

npx playwright test tests/specs/cart.spec.js --headed --slow-mo 500


Esto abrirá el navegador y mostrará la automatización completa del flujo de compra.

## Autor
**Miguel Dávila** 
QA Automation Engineer
Prueba técnica – Double V
Octubre 2025