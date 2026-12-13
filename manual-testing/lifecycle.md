# Testing across a software release

The software development life cycle (SDLC) describes how a product change gets designed, built, released and maintained. The software testing life cycle (STLC) describes the testing work that happens across that change. In a team that releases frequently, these activities can overlap in the same week or repeat after a requirement changes.

| Activity | What a tester can do | Ticket Desk example |
| --- | --- | --- |
| Review the requirement | Identify missing examples, boundaries and business risks | Ask whether both 1 and 5 are allowed |
| Plan | Agree on scope, environments, data and readiness criteria | Decide whether the supported mobile browsers need a release check |
| Design | Create cases, examples and exploratory charters | Pick counts immediately below and above the limit |
| Prepare | Confirm the build, tools and fictional accounts are available | Check the current build opens and identify its version |
| Execute | Run cases and capture actual outcomes | Record what happens after submitting 6 |
| Confirm and regress | Repeat the defect and nearby behavior after the fix | Verify rejection of 6 and acceptance of 5 |
| Report and close | Share the evidence, unresolved risk and follow-up | Record a missing device session before release |
| Monitor | Review agreed post-release signals with the owning team | Look for a change in invalid-quantity errors |

## Work with the team before a bug exists

In a story review, bring one normal and one boundary example. Ask the developer and product owner what should happen in both cases. Add their decision to the acceptance criteria. During implementation, check an early build or review the interface so confusing language can be fixed before a larger test run.

## Ready to start and ready to finish

Entry criteria are the conditions needed to start a planned run, such as a deployed build and approved test data. Exit criteria are the conditions the team uses to decide when evidence is sufficient, such as completing all critical workflows and reviewing open defects. A release decision belongs to the team members who own that risk. Document their decision and the remaining evidence gaps.

## Practice

The team realizes halfway through development that a workshop may allow different limits per event. Update the cases for the original event and make one new case using a different limit. Ask who sets the limit, when changes take effect, and what happens to existing bookings.
