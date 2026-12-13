# Playwright lab and debugging

From the `practice` folder, install Node.js dependencies and Chromium. Stop any manually started Ticket Desk server first, then run the following.

```sh
npm ci
npx playwright install chromium
npm test
```

The [booking suite](../../practice/tests/booking.spec.cjs) opens the page, finds the quantity input by label and the submit control by role, and checks what the user sees. The API tests read the response directly and do not start a browser page.

## Read a test in three steps

```js
await page.goto('/')
await page.getByLabel('Number of tickets').fill('5')
await page.getByRole('button', { name: 'Book tickets' }).click()
await expect(page.getByRole('status')).toHaveText('Booked 5 tickets.')
```

The first line opens the local page. The next two enter data and submit. The last line waits for the visible result and compares it with the expected text.

## Change one case and explain the result

Add a case for the lower boundary. Use 1 and expect “Booked 1 ticket.” Try this case once with the plural in the expectation and examine the failure. Fix the expectation based on the rule and rerun. Here the app behaved correctly and the test had the mistake.

For an app defect, use the [intentional bug exercise](../../course/06-automate-a-check.md). The error should report the exact difference between the range message and “Booked 6 tickets.”

## Debug without guessing

1. Read the first failing assertion and its actual result.
2. Open `npx playwright show-report` and inspect the failure trace when available.
3. Check whether the tested page is the expected build and state.
4. Use `npm run test:ui` to watch the steps. Use a purposeful expectation, such as waiting for a visible status, when timing matters.
5. Re-run a single case with `npm test -- --grep 'rejects six tickets'` during investigation. Run the entire suite before you finish.

[Playwright best practices](https://playwright.dev/docs/best-practices) · [Trace viewer](https://playwright.dev/docs/trace-viewer-intro)
