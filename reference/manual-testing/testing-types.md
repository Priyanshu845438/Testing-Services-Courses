# Manual testing types and levels

A single check can belong to several categories. Booking two tickets from the browser can be a functional check, a system-level check, and part of a smoke suite. Each term describes a different decision about the test.

## Levels describe how much of the system you include

| Level | What you check | Ticket Desk example |
| --- | --- | --- |
| Component or unit | One small piece in isolation | Review the booking rule using sample inputs. Developers usually automate this level. |
| Component integration | Two pieces working together | The form passes the entered quantity to the booking rule and displays the result. |
| System | The complete product against its rules | Submit a booking, read the result, and recover from invalid input. |
| System integration | An interaction between separate systems | A hypothetical booking system sends an approved booking ID to a confirmation service. |
| Acceptance | Whether the product meets a business or user need | Workshop staff agree that customers can book within the limit and understand what to do after an error. |

End-to-end testing follows a complete user journey across the pieces it needs. An end-to-end test for a larger booking product could cover selecting a workshop, reserving seats, and seeing the new reservation in an account. User acceptance testing (UAT) asks a business representative or intended user to judge readiness against acceptance criteria. Operational acceptance testing asks people who run the service to check readiness for tasks such as recovery and support.

Alpha testing usually involves selected people in a controlled setting before broad release. Beta testing involves selected external users in their own settings. Decide what feedback to request and who will address it before opening either group.

## Types describe the question you want answered

| Type | Question | Example and evidence |
| --- | --- | --- |
| Functional | Does the product follow the rule? | Submit 5 and record the confirmation. |
| Positive | Does a valid request succeed? | Submit 1 and look for the singular “ticket.” |
| Negative | Does an invalid request get handled clearly? | Submit 0 and check the message and whether you can correct it. |
| User interface | Can I see and operate the controls? | Compare field labels and the result at two window sizes. |
| Usability | Can a new user understand the next action? | Give someone a booking task without hints and record where they pause. |
| Accessibility | Can people use the feature with different needs or input methods? | Complete the flow with a keyboard and check focus visibility and error recovery. |
| Compatibility | Does the feature work in the supported environments? | Repeat the same checks in Safari and Chromium and record versions. |
| Localization | Is the adapted interface appropriate for the target locale? | Check translated labels, date formats and whether longer text fits. |
| Internationalization | Can the product support different locales? | Try changing locale and check that formatting changes without altering stored values. |
| Installation and upgrade | Can users install or update successfully? | Upgrade a sample mobile build and verify the existing fictional booking stays visible. |
| Reliability and recovery | Can users resume after an interruption? | Switch apps mid-flow, return, and record whether the entered quantity survived. |
| Data integrity | Do the saved values match the result shown to users? | In a fictional persistent version, compare the confirmation with the stored count. |
| Performance | Is the feature responsive under agreed conditions? | Measure booking preview latency in the approved environment. |
| Security | Are data and actions protected according to policy? | Review the allowed outcomes for booking owner, staff, and guest. |
| Compliance | Does the product meet a specified requirement? | Map an applicable accessibility criterion to a manual check and evidence. |

A functional check examines what the product does. Non-functional checks cover qualities such as speed, reliability and accessibility. Some requirements combine both. For example, a seating chart can load the correct information and still be unusable with a keyboard.

## Timing and test selection

| Term | When to use it | Example |
| --- | --- | --- |
| Smoke test | After getting a new build, before spending time on deeper checks | Open the page and complete a valid booking. |
| Sanity check | When the team wants a quick check around a narrow change | Try 5 and 6 after an edit to the upper limit. Teams use this label differently, so agree on the actual scope. |
| Confirmation testing | After a specific reported defect is fixed | Repeat the report's six-ticket steps on the fixed build. |
| Regression testing | After a change could affect existing behavior | Check 1, decimal input, blank input and keyboard submission after the fix. |
| Scripted testing | When the check needs repeatable steps and a known result | Follow a checklist for the weekly browser run. |
| Exploratory testing | When you need to learn while testing | Spend 20 minutes trying to recover from booking errors, following issues you uncover. |
| Ad hoc testing | When you make an informal check without a planned session | Try the same action again while a developer is investigating. |
| Session-based exploratory testing | When exploration needs a traceable goal and notes | Record your charter, timing, inputs, findings and questions. |

## Where the evidence comes from

Static testing reviews a work product without running it. Find a contradiction in a requirement, unclear text in a design, or a missing expected result in a test case. Dynamic testing runs the app and observes behavior.

Black-box techniques work from requirements and visible behavior. White-box techniques use knowledge of the implementation. Gray-box testing uses partial internal information, such as knowing which data stores or components interact. The manual Ticket Desk exercises are mostly black-box checks.

## Practice

The booking limit changed yesterday. You have ten minutes to check the new build before it goes to a larger team. Choose checks for smoke, confirmation and nearby regression. Then decide one thing to leave for a later exploratory session.

<details>
<summary>Sample answer</summary>

Complete one normal booking as a smoke check. Repeat the original issue with the first rejected value to confirm the fix. Try the highest allowed value and check that a decimal is still rejected. Use the later exploratory session to check repeated submissions, keyboard recovery, rotation and other interruptions.

</details>
