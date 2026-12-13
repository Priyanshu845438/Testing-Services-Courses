import { check, sleep } from 'k6'
import http from 'k6/http'

export const options = {
  vus: 2,
  iterations: 10,
  thresholds: {
    checks: ['rate==1'],
    http_req_failed: ['rate==0'],
    http_req_duration: ['p(95)<300'],
  },
}

export default function () {
  const response = http.get('http://127.0.0.1:4173/api/booking-preview?quantity=5')

  check(response, {
    'status is 200': result => result.status === 200,
    'preview accepts quantity 5': result =>
      result.status === 200 && result.json('ok') === true,
  })

  sleep(0.25)
}
