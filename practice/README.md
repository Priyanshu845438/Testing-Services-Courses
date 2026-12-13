# Practice with Ticket Desk

| What you want to try | Where to start |
| --- | --- |
| Book in the browser without installing anything | Download and extract the course, then open `practice/index.html` |
| Reproduce the six-ticket bug | [First manual lesson](../course/01-find-your-first-bug.md) |
| Check an HTTP reply | [Local API lab](../reference/api-testing/local-lab.md) |
| Run browser and API tests | [Playwright lab](../reference/automation-testing/playwright-lab.md) |
| Measure a small local workload | [k6 lab](../reference/load-testing/local-k6-lab.md) |

## Run the browser and API checks

Install [Node.js 24 LTS](https://nodejs.org/en/download). From your downloaded course folder, run:

```sh
cd practice
npm ci
npx playwright install chromium
npm run test:unit
npm test
```

The unit checks run the booking rule directly. Playwright starts the server for the test run. To explore the API yourself, run `npm start` from `practice` and open [the local demo](http://127.0.0.1:4173/). Stop the server with **Ctrl+C** before running Playwright.

[Back to the course](../course/README.md)
