# Mini project · Test Ticket Desk

**Goal** · Produce a small work sample you could explain in an interview. About 30 minutes.

Imagine the workshop opens for booking tomorrow. Your job is to give the team enough evidence to decide whether it is ready.

- [ ] Write and run five checks. Include a boundary, an invalid input, a keyboard check, and a small-screen check.
- [ ] Reproduce the practice bug with `?bug=1` and write a bug report with expected and actual results.
- [ ] Use the [AI exercise](04-use-ai-to-help-test.md) to improve one check. Record one suggestion you corrected or questioned. The sample draft works here too.
- [ ] Optional · Add or edit a Playwright check, then save the output of the run.
- [ ] Write a three-line release note covering what passed, the biggest risk, and what you would verify next.

| Copy this blank table into your report | Input or steps | Expected | Actual | Pass / Fail |
| --- | --- | --- | --- | --- |
| Check 1 | | | | |

<details>
<summary>See a sample release note</summary>

The booking range and keyboard flow worked in the normal app on the browser I tested. The practice build let me book six tickets, which breaks the stated limit. I would confirm that the fix rejects six while still accepting five, then repeat the keyboard check on another browser.

</details>

A reader should be able to repeat your checks, understand the impact of the bug, and tell which results you observed. Include your browser and date. Share only fictional data and practice screenshots.

[Test case and bug report templates](../reference/test-cases/templates.md)

[← Previous lesson](07-run-checks-on-github.md) · [Try the 60-minute manual testing workbook](../reference/manual-testing/release-workbook.md)

[Course map](README.md)
