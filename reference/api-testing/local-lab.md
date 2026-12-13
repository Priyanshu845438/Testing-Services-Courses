# Test the Ticket Desk API locally

From the downloaded course’s `practice` folder, run `npm start`. The server needs Node.js 24 and has no runtime dependencies. Keep that terminal open. The endpoint calculates a preview and creates no booking record.

## Browser or terminal

[Open the valid preview](http://127.0.0.1:4173/api/booking-preview?quantity=5). In Developer Tools, open Network and reload. Select the request to see the status and response body.

On macOS or Linux, run the following in another terminal. On Windows PowerShell, use `curl.exe` if `curl` refers to a different command on your machine.

```sh
curl -i 'http://127.0.0.1:4173/api/booking-preview?quantity=5'
curl -i 'http://127.0.0.1:4173/api/booking-preview?quantity=6'
curl -i 'http://127.0.0.1:4173/api/booking-preview?quantity=2.5'
curl -i 'http://127.0.0.1:4173/api/booking-preview'
```

The first response is 200. The other three are 400. Compare the JSON fields and report a difference if any response disagrees with the [expected cases](../test-cases/ticket-desk-suite.md).

## Postman

Use the desktop application or Desktop Agent for a server on your computer. Create an HTTP GET request with the same localhost URL, select **Send**, then read the status and JSON body. Set the `quantity` query parameter to 5 and save the valid example. Duplicate the request for a decimal case and change the value to 2.5.

[Postman agents documentation](https://learning.postman.com/docs/getting-started/about-postman-agent/)

## Playwright

The [runnable tests](../../practice/tests/booking.spec.cjs) use Playwright's `request` fixture. Stop the manual server first, then run the following. The test runner starts the server.

```sh
npm ci
npm test -- --grep 'the API'
```

Add a case for a missing quantity and expect 400 and `ok: false`. Each assertion explains a different part of the contract.
