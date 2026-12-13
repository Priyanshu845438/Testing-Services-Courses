# Map requirements to test results

A traceability matrix links a product requirement to the cases that cover it. Use it to see which rules lack evidence and which cases to revisit when a requirement changes.

| Requirement | Cases | Example result | Decision |
| --- | --- | --- | --- |
| R1. Whole quantities 1–5 are allowed | BOOK-01 through BOOK-06 | 5 pass, BOOK-04 fails in practice bug mode | Confirm the maximum on the fixed build |
| R2. User can recover from invalid quantity | BOOK-07 | Pass | Include in regression after message changes |
| R3. User can complete the flow with a keyboard | BOOK-08 | Pass in Chromium | Repeat in the other supported browser |
| R4. Booking works at supported mobile widths | BOOK-09 | One narrow-window check passes | Real phone check remains open |

Coverage is about the scope you defined. If there are four documented rules and all four map to cases, each rule has a case. That fact alone leaves open whether every case ran or passed. Report rule coverage, execution and release risks separately.

## Read a run summary

If 13 checks were planned, 10 executed, 8 passed, 2 failed, 2 were blocked and 1 was skipped, execution is 10 of 13 and the pass rate among executed checks is 8 of 10. Name the denominator each time. List unresolved risks by impact rather than relying on percentages.

## Decide what to automate

Repeatable, stable cases with known outcomes are good candidates. Automate BOOK-04 once the expected error is agreed. Keep a manual usability session for whether someone who has never seen the form understands how to recover. Keep both kinds of evidence in the release note.
