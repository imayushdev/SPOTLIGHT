import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 50,
  iterations: 50,
};

const TOKEN = 'eyJraWQiOiJlOWE0YzFiNS1mNDE4LTQxMzAtODFiYi03OTQ5YmZkOGY4YjciLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJzZWN1cml0eSIsInN1YiI6InJhbWVzaEBnbWFpbCIsImV4cCI6MTc5NjgzOTY1MSwiaWF0IjoxNzk2ODM4NzUxLCJqdGkiOiI4OTJhYTc4My0xNjAzLTQ5ZjAtYjUxYi0zY2MxYjQwOTcxNTQiLCJyb2xlcyI6WyJVU0VSIiwiRkFDVE9SX1BBU1NXT1JEIl19.K3yOrIEq_FJzkXTa2ZkvRNjrH5k4Crsc9a-FukPLmmuqU5nJmCERPxAdsAi-t4abJ5B32PgXahr09b1KI5PonzresOh40LiIMwJ3Be10BFxsYoIASzb46D_Lb_7W0DrWihedI5lPobFiGg4jFK1suwnR3Sc38MXdudggVYT36QwtrOBoM9URPTdEld6tBB4DMdarArYodw6PW1kx_jk7N03shfrS6eWM1mOFUmaQElshcYrqENDNgJx-g6JOHCdiwdGe6cdaH2ItlU7PXO0ZEzus3LQAai_wPVaDGEXGFIOCOrfp3hKZWReFBiaY3FHw7j6K3Nmhpwzg4dTk2YvBzg';

export default function () {
  // Update '1' to an actual showId in your database
  const showId = 1;
  const url = `http://localhost:8080/api/v1/bookings/shows/${showId}`;

  // Update profileId and seatLabels to match an actual user & available seat in your DB
  const payload = JSON.stringify({
    profileId: 1,
    seatLabels: [ "A1" ]
  });

  const res = http.post(url, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${TOKEN}`,
    },
  });

  if (__ITER === 0) {
    console.log('SAMPLE RESPONSE -> STATUS:', res.status, 'BODY:', res.body);
  }

  check(res, {
    'Booked (201) or Clean Conflict (400/409)': (r) =>
      [200, 201, 400, 409].includes(r.status),
  });
}
