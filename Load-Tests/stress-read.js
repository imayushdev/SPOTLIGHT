import http from 'k6/http';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '5s', target: 10000 },  // Pehle 5 sec mein 100 users aayenge
    { duration: '10s', target: 50000 }, // Agle 10 sec mein achanak 500 users ka spike!
    { duration: '10s', target: 50000 }, // 10 sec tak 500 users lagatar attack karenge
    { duration: '5s', target: 1000 },    // Phir traffic shant hoga
  ],
};

export default function () {
  const res = http.get('http://localhost:8080/api/v1/movies');

  check(res, {
    'Status is 200 OK': (r) => r.status === 200,
  });
}
