# Plan, run and report a manual test

## Plan around release risk

A risk combines the chance of a problem and its impact. Start with failures that block a task, lead to an incorrect charge or record, or affect a group that depends on a particular device or input method. Ask the product owner which situations matter most if two requirements compete.

For a booking limit change, write down the build, scope, environments and time you have. Confirm that the build opens and you can create fictional data. Agree on what counts as finished, such as completing the priority cases and having an owner for each open release risk.

## Run and record results

1. Start from the stated preconditions and record the environment.
2. Complete one case at a time. Record observed behavior beside the expected result.
3. Mark each case passed, failed, blocked, skipped or unrun. A blocked check needs the reason and what would unblock it.
4. If a test fails, verify the build and data once. Save the smallest evidence another person needs to repeat it.
5. Recheck a fix using the original steps. Run relevant regression cases around the behavior that changed.

## Write a bug report a teammate can reproduce

| Field | Ticket Desk example |
| --- | --- |
| Title | Ticket Desk accepts six tickets when the maximum is five |
| Environment | Chromium and the exact build, with the practice bug mode on |
| Steps | Enter 6 and choose **Book tickets** |
| Expected | Show the whole-number range message |
| Actual | “Booked 6 tickets.” |
| Impact | A booking can exceed the published limit |
| Evidence | One cropped screenshot of the result and the browser version |

Severity describes impact. Priority describes how soon the team plans to address it. An unrecoverable loss of a booking usually has higher severity than a typo. A typo on tomorrow’s public launch screen may still have high priority.

## Report what the team needs to decide

“Of 12 planned checks, 9 passed, 1 failed and 2 were blocked. The failed check allows a sixth ticket. The blocked iPhone checks require a build that the device can install. I would confirm the booking fix before opening registration.”

Record time, build and scope with the counts. A high pass percentage can hide a serious defect when most cases cover low-risk behavior.
