# Automate a check

**Goal** · Run a browser test and see it catch the same booking bug you found by hand. About 30 minutes.

Automation repeats known checks. In Playwright, you tell a browser **where to go → what to do → what to expect**. An **assertion** is the instruction that compares what happened with what you expected.

| Level | Example |
| --- | --- |
| Unit | Check the ticket limit in the rule function |
| API | Check the preview response for a decimal |
| End-to-end | Enter a count, book, and read the result in a browser |

## Try it

Install [Node.js 24 LTS](https://nodejs.org/en/download) and open a terminal in the extracted course’s `practice` folder. If a Ticket Desk server is running from the previous lesson, stop it first with **Ctrl+C**.

```sh
npm ci
npx playwright install chromium
npm test
```

Playwright starts Ticket Desk for you. On Linux, use `npx playwright install --with-deps chromium` if browser system dependencies are missing. Run `npm run test:ui` to watch the steps, or `npx playwright show-report` to read the latest report.

Open [the booking tests](../practice/tests/booking.spec.cjs). In the first check, change the input to 1 and the expected message to `Booked 1 ticket.` Run `npm test` again.

<details>
<summary>See the test catch the practice bug</summary>

On macOS or Linux, run `PRACTICE_BUG=1 npm test`. In Windows PowerShell, run `$env:PRACTICE_BUG = '1'; npm test`, then `Remove-Item Env:PRACTICE_BUG`.

The test that rejects six tickets should fail with “Booked 6 tickets.” Open the HTML report and use the trace to see what the browser did. Clear the practice flag, then run again to confirm the normal app passes.

</details>

[Playwright writing tests](https://playwright.dev/docs/writing-tests) · [Trace viewer](https://playwright.dev/docs/trace-viewer-intro)

[Automation testing reference](../reference/automation-testing/README.md)

[← Previous lesson](05-test-an-api.md) · [Course map](README.md) · [Next lesson →](07-run-checks-on-github.md)
