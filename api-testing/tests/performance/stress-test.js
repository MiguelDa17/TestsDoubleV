import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 100 },
    { duration: '30s', target: 250 },
    { duration: '30s', target: 400 },
    { duration: '30s', target: 550 },
    { duration: '30s', target: 700 },
    { duration: '30s', target: 850 },
    { duration: '30s', target: 1000 },
    { duration: '1m', target: 1000 },
    { duration: '30s', target: 0 },
  ],
};

const BASE_URL = 'https://fakestoreapi.com';

export default function () {
  const res = http.get(`${BASE_URL}/products`);
  check(res, {
    'GET /products - status 200': (r) => r.status === 200,
  });
  sleep(1);
}
