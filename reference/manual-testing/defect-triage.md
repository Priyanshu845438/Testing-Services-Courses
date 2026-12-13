# Report, triage and verify defects

An engineer needs to know what to repeat. A product owner needs to know who is affected. A tester who revisits the report needs to know which build and environment produced the result.

## Write the smallest reproduction

| Field | Example |
| --- | --- |
| Title | Ticket Desk accepts 6 tickets when the limit is 5 |
| Build and mode | Downloaded course, practice bug mode active using `?bug=1` |
| Environment | Replace this with the browser, version and operating system you used |
| Preconditions | Open the form with a blank quantity field |
| Steps | Enter 6. Select **Book tickets**. Read the result. |
| Expected | “Enter a whole number from 1 to 5.” |
| Actual | “Booked 6 tickets.” |
| Evidence | Record what you observed. If you repeated the issue, include the count of reproductions. |
| Impact | The interface confirms a quantity above the advertised limit. The demo has no saved booking. |

If the result is intermittent, include a rough frequency and what changes between attempts. Preserve relevant details such as orientation, account state or the order of steps. For a screenshot or trace, use fictional data and remove sensitive content before sharing.

## Decide what kind of work the report needs

| What you found | Useful next action |
| --- | --- |
| Reproducible behavior that breaks the rule | Log a defect and link the requirement and cases. |
| Rule is missing or conflicting | Open a requirement question with the observed behavior. |
| App works as agreed but is confusing | Report usability feedback with the tasks and friction observed. |
| A required environment is unavailable | Record a blocked test and name the prerequisite. |
| A matching defect is already tracked | Add new evidence to the existing report and link your run. |

Severity describes harm. Priority describes timing. Booking above the cap may be important before launch if it affects capacity. A display typo can be urgent if it appears in tomorrow’s public invitation. Agree on both during triage. Record which build the decision applies to and who owns the next step.

## Follow the report to a decision

A typical workflow is **Open → Investigating → Ready for retest → Closed**. Teams also use statuses for duplicate, deferred and reopened work. For a retest, repeat the original preconditions and steps on the specified fixed build. Compare expected and actual results. Then check related behavior separately.

For the local exercise, switch from the practice-bug URL to the normal URL to simulate comparing two builds. Check 6 again for confirmation. Check 5 for regression. If the defect still appears on the build marked fixed, reopen it with the new evidence. If the expected build is unavailable, mark the retest blocked.

[ISTQB Foundation Level syllabus, section 5.5](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) · [Copy the report template](../test-cases/templates.md)
