# Run a small k6 test locally

The practice script is fixed to the Ticket Desk loopback server. Its thresholds are exercises. A laptop run cannot establish a service capacity target for production.

1. Install [Grafana k6](https://grafana.com/docs/k6/latest/set-up/install-k6/) and Node.js 24.
2. From the repository root, run `npm start` and leave the terminal open.
3. Open another terminal in the same folder and run `k6 run load-testing/ticket-desk-smoke.js`.
4. Read the number of checks, the unexpected error rate and the p95 request time.
5. Stop the Ticket Desk server with **Ctrl+C** when done.

The script makes a small number of local preview requests. It checks the status and response body before evaluating the run. A failed threshold makes k6 return a nonzero exit code, which can fail a CI step.

## Compare two controlled runs

Run twice in the same environment and record the total requests, errors and p95. If one run is much slower, check what else was using the machine. Small samples vary. Compare changes under the same conditions before drawing a conclusion.

## Use the result in a report

If p95 is 45 ms and all checks pass, say “The local booking-preview smoke test passed on my machine.” Include the script, tool version and environment when sharing the result.

[Grafana k6 thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/)
