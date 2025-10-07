# API & Performance Testing – Your Store

Este módulo incluye tanto las pruebas **funcionales de API** con Playwright como las **pruebas de carga y estrés** con k6 sobre la API pública [FakeStoreAPI](https://fakestoreapi.com/docs).

---

## Tecnologías utilizadas
- Node.js  
- Playwright Test (modo API)  
- k6 (para pruebas de carga y estrés)  
- JavaScript (ES Modules)

---

## Estructura del proyecto

api-testing/
├── node_modules/
├── report/
│ ├── functional-report.json
│ └── load-report.json
├── tests/
│ ├── functional/
│ │ └── products.test.js
│ └── performance/
│ ├── load-test.js
│ └── stress-test.js
├── package.json
└── package-lock.json

---

## Instalación

```bash
cd api-testing
npm install
#Ejecución de pruebas funcionales (Playwright)
npx playwright test tests/functional/products.test.js
Resultado:
Se genera el archivo report/functional-report.json con los tiempos de respuesta y estado de cada endpoint.

Ejecución de pruebas de carga y estrés (k6)
#Load Test
Simula 150 usuarios concurrentes durante 2 minutos en los endpoints GET /products y POST /products:

k6 run tests/performance/load-test.js
#Stress Test
Escala gradualmente de 100 a 1000 usuarios en intervalos de 150, midiendo la estabilidad del servicio:


#k6 run tests/performance/stress-test.js
Resultado:
El resumen del test se mostrará en consola y se puede exportar a JSON (report/load-report.json) o a HTML mediante herramientas externas como k6-reporter.

#Casos de prueba implementados
ID	Descripción	Endpoint	Método
TC01	Consultar productos electrónicos	/products/category/electronics	GET
TC02	Obtener un producto específico	/products/5	GET
TC03	Crear un nuevo producto	/products	POST
TC04	Actualizar imagen de producto	/products/{id}	PUT
TC05	Validar rendimiento bajo carga	/products	GET / POST

#Resultados esperados
Todos los endpoints devuelven status code 200–201

Los tiempos de respuesta promedio se mantienen por debajo de 1s

La API responde correctamente ante 150–1000 usuarios concurrentes

Reportes disponibles en formato JSON

#Autor
Miguel Dávila
QA Automation Engineer
Prueba técnica – Double V
Octubre 2025