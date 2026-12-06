import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
  stages: [
    {duration: "15s", target: 0-50},
    {duration: "30s", target: 50},
    {duration: "15s", target: 50-0},
  ],
  thresholds: {
    http_req_duration: ['p(95) < 250'],
    http_req_failed: ['rate < 0.02']
  }
};

export default function() {
  // default, change to answer later
  let res = http.get('https://quickpizza.grafana.com');
  check(res, { "status is 200": (res) => res.status === 200 });
  sleep(1);
}
