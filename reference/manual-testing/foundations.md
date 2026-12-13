# What a manual tester checks

In Ticket Desk, the page promises to accept one to five whole tickets. You can hand a tester the same page and ask three different questions. Can we make a valid booking? What happens when a customer makes a mistake? What evidence would we need to open registration tomorrow? The first two produce observations. The third helps a team decide what to do with them.

## See the difference between a requirement, a case and a result

| Term | Ticket Desk example |
| --- | --- |
| Requirement | Enter a whole number from 1 to 5 inclusive. |
| Test condition | A quantity greater than the maximum is rejected. |
| Test case | Enter 6, submit and check for the range message. |
| Expected result | “Enter a whole number from 1 to 5.” |
| Actual result | In practice bug mode, the page says “Booked 6 tickets.” |
| Test basis | The requirement and any agreed designs, rules or contracts that define expected behavior. |
| Evidence | A run record with input, build or mode, result and a screenshot when useful. |

A reliable source for the expected result is sometimes called a **test oracle**. It can be an approved product rule, a standard, an agreed design or a verified calculation. If the help text and business rule disagree, record both and ask which rule applies. Treat the mismatch as an open question until a decision is recorded.

## Error, defect, failure and root cause

A person can make an error while interpreting the requirement. The app might then contain a defect, such as an incorrect upper bound. A failure is the behavior you observe when the defect is triggered. You can report that the screen accepted 6 before anybody knows the root cause. An incorrect operator, a stale build, or an unintended configuration each calls for a different fix.

Testing discovers evidence about quality and risk. Debugging investigates and fixes a cause. Quality assurance includes preventative work such as reviewing acceptance criteria and agreeing how changes get tested. Several people can participate in all three activities.

## Seven principles with practical consequences

| Principle | What to do with it |
| --- | --- |
| Tests can reveal defects | State what you tested and what you observed. A pass establishes evidence for the scenario you ran. |
| Exhaustive testing is usually impractical | Choose examples by risk, boundaries and representative groups. |
| Start early | Review the maximum quantity and error message before the form is built. |
| Defects can cluster | If booking recovery has repeated issues, explore related states and actions. |
| Tests can lose their effectiveness | Change inputs and scenarios when a suite keeps repeating the same coverage. |
| Testing depends on context | A booking preview and a payment service need different depth, evidence and approvals. |
| Defect counts alone cannot prove usefulness | Ask whether attending customers can actually complete the booking and understand the result. |

## Check your understanding

You tested 1, 3 and 5 successfully on desktop. A teammate asks whether the feature is ready. Write a one-sentence response that states what passed and names one important gap.

<details>
<summary>Sample response</summary>

The normal form accepted 1, 3 and 5 on desktop Chromium in this run. I still need to verify rejection above and below the range and try one supported mobile device before recommending release.

</details>

[ISTQB Foundation Level syllabus, sections 1.1–1.4](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) · [Manual testing map](README.md)
