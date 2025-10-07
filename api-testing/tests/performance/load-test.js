import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 150 }, 
    { duration: '2m', target: 150 },  
    { duration: '30s', target: 0 },   
  ],
};

const BASE_URL = 'https://fakestoreapi.com';

export default function () {
  // 1-GET: listar todos los productos
  const resGet = http.get(`${BASE_URL}/products`);
  check(resGet, {
    'GET /products - status 200': (r) => r.status === 200,
  });

  // 2-POST: crear un nuevo producto
  const payload = JSON.stringify({
    title: `Load Test Product ${__VU}-${__ITER}`,
    price: Math.floor(Math.random() * 500),
    description: 'Producto creado en test de carga',
    image: 'https://placeimg.com/640/480/tech',
    category: 'electronics',
  });

  const headers = { 'Content-Type': 'application/json' };
  const resPost = http.post(`${BASE_URL}/products`, payload, { headers });
  check(resPost, {
    'POST /products - status 201': (r) => r.status === 201,
  });

  sleep(1); 
}
