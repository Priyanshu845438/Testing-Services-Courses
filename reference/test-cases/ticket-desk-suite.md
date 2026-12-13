# Ticket Desk case suite

Open [the local practice app](../../practice/index.html) in your downloaded copy. Use the normal URL for the cases below. Refresh between cases when you need a fresh page.

| ID | Requirement or risk | Steps or data | Expected |
| --- | --- | --- | --- |
| BOOK-01 | Lower boundary | Submit 1 | “Booked 1 ticket.” |
| BOOK-02 | Upper boundary | Submit 5 | “Booked 5 tickets.” |
| BOOK-03 | Below range | Submit 0 | “Enter a whole number from 1 to 5.” |
| BOOK-04 | Above range | Submit 6 | Same range message |
| BOOK-05 | Fraction | Submit 2.5 | Same range message |
| BOOK-06 | Missing input | Leave the field blank and submit | Same range message |
| BOOK-07 | Correction | Submit 6, then replace it with 2 and submit | The error is followed by “Booked 2 tickets.” |
| BOOK-08 | Keyboard | Tab to the field, enter 2, tab to the button and press Enter | Focus is visible and the confirmation appears |
| BOOK-09 | Small screen | Submit 2 in a narrow window | The label, button and result fit without horizontal scrolling |
| API-01 | Preview a booking | Open the preview endpoint with quantity 5 | HTTP 200, `ok: true`, count of five in the message |
| API-02 | Reject invalid quantity | Open the preview endpoint with quantity 2.5 | HTTP 400, `ok: false`, range message |

Run API-01 and API-02 after starting the local server with `npm start` from the `practice` folder. See [the API lab](../api-testing/local-lab.md) for the full request examples.

## Complete run example

BOOK-04, browser Chromium, practice bug mode. Submit 6. Expected the range message. Observed “Booked 6 tickets.” Mark it Failed and link the defect report. Remove `?bug=1`, repeat the check, and save that result separately because it came from a different mode.

## Extend the suite

Write a case for changing 5 to blank after a successful submission. Start by deciding what message should be visible after the second action. Then describe the data you would need for a genuine mobile compatibility check, such as the device model, browser and operating system.
