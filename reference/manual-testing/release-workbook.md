# Manual testing workbook · Decide whether to open registration

You have 60 minutes to test a small workshop booking form. A previous build allowed a customer to exceed the limit. Your job is to give the release owner a recommendation they can defend.

## 1. Review the brief · 10 minutes

The [offline Ticket Desk form](../../practice/index.html) accepts whole ticket counts from 1 through 5. The normal page should state the result after submission and let the customer correct an invalid quantity. The practice bug URL includes `?bug=1`. Use the normal URL as the candidate build and the practice bug URL as a simulated earlier build. Both are local modes of the same app.

List the main risks before choosing cases. A quantity above the limit can make the confirmation unreliable. A hard-to-find error can prevent a customer from finishing. A device or browser gap matters if that environment is supported.

## 2. Design and prioritize · 15 minutes

Create six functional cases from the rule, then add a keyboard recovery check and a narrow-screen check. Include a setup, input, expected result and priority for each. Use the [case templates](../test-cases/templates.md) or fill in the table.

| ID | Rule or risk | Setup and input | Expected | Actual and status |
| --- | --- | --- | --- | --- |
| M01 | Upper valid boundary | Normal page, submit 5 | “Booked 5 tickets.” | |
| M02 | Upper invalid boundary | Normal page, submit 6 | Range message | |
| M03 | | | | |
| M04 | | | | |
| M05 | | | | |
| M06 | | | | |
| M07 | | | | |
| M08 | | | | |

## 3. Run and investigate · 25 minutes

Run the normal-page checks and note your environment. Use the older simulated build to reproduce the six-ticket defect and write it up. Return to the candidate and repeat the original steps. Confirm the correct behavior at 5 after the retest. If you run out of time, mark the remaining cases unrun or blocked and explain why.

Use the [exploratory charter](exploratory-testing.md) for a separate session if you want to extend the exercise. Save the result of each mode in its own run record.

## 4. Recommend a release decision · 10 minutes

Use three sentences. State the strongest evidence, name the risk or coverage gap, and recommend what the release owner should do next.

<details>
<summary>Check your worksheet</summary>

Use 1, 0, 2.5 and blank for M03–M06. M07 can submit 6 with the keyboard, then correct it to 2 and submit again. M08 checks that the input, button and result remain reachable in a narrow viewport. Record what you actually see rather than copying expected results into the Actual column.

A possible recommendation after the relevant checks pass is “The candidate rejected 6, accepted 5, and let me correct invalid input with the keyboard in Chromium. The older practice mode reproduced the six-ticket defect. I’d complete one supported mobile-browser run before recommending registration for mobile users.”

</details>

## Review your portfolio sample

- Can a teammate repeat a case using the environment, preconditions and input you recorded?
- Did you separate the expected rule from what happened?
- Does the defect report identify the correct build or mode?
- Did you confirm the fix and check nearby behavior separately?
- Does the release recommendation name open coverage gaps?
- Does the evidence contain only information appropriate to share?

[Manual testing map](README.md) · [Beginner portfolio project](../../course/08-finish-the-project.md)
