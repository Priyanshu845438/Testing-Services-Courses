# Work through a full test design

Use the actual Ticket Desk form for the first exercise. Use the fictional reservation policy later for decision tables and state transitions.

## Derive cases from the ticket limit

Ticket Desk accepts whole numbers from 1 through 5. The rule has two parts. The value must be a whole number and its value must be within the range.

| Condition | Input | Expectation |
| --- | --- | --- |
| Representative valid | 3 | Confirmation says “Booked 3 tickets.” |
| Lower valid boundary | 1 | Confirmation says “Booked 1 ticket.” |
| Closest invalid below | 0 | Range message |
| Upper valid boundary | 5 | Confirmation says “Booked 5 tickets.” |
| Closest invalid above | 6 | Range message |
| Non-integer | 2.5 | Range message |
| Blank | Clear the field | Range message |

Report how the browser handled anything unusual you typed. Some number fields interpret or prevent certain characters before the app sees them. If you test a particular text format, check whether the requirement specifies the entered format, the numeric value, or both. Record ambiguity before calling the result a defect.

## Build a decision table for a proposed policy

Assume a fictional reservation can be cancelled only by its owner, while it is held and strictly before 18:00 local time. Failed actions leave the booking unchanged. The policy does not specify which message takes precedence when several conditions fail.

| Case | Owner? | Held? | Before cutoff? | Expected |
| --- | --- | --- | --- | --- |
| C1 | Yes | Yes | Yes | Cancel and release one seat |
| C2 | No | Yes | Yes | Deny and preserve state |
| C3 | Yes | No | Yes | Deny and preserve state |
| C4 | Yes | Yes | No | Deny and preserve state |
| C5 | No | No | No | Deny and preserve state. Ask which reason should be shown. |

Three yes/no conditions produce eight combinations. The table exercises a successful rule, each individual rejection and one combined rejection. Add the other three if error precedence or combinations of conditions are important. If the product promises the same handling across all failures, you can use a smaller change-focused subset and explicitly record its scope.

## Walk the booking states

| From | Event | To or observable result |
| --- | --- | --- |
| New | Hold | Held |
| Held | Confirm | Confirmed |
| Held | Cancel under the agreed policy | Cancelled |
| Held | Hold expires | Expired |
| Cancelled | Confirm | Rejection. Booking stays cancelled. |
| Expired | Confirm | Rejection. Booking stays expired. |

Test valid transitions and invalid transitions relevant to the risk. A workflow check can cover multiple valid transitions in sequence. Use an isolated invalid-transition case when multiple failures in one test could make the cause unclear.

## See what code coverage can and cannot tell you

Consider a rule that checks valid quantity and then shows a confirmation or an error. Running both outcomes covers both branches of that decision. Those runs could use 3 and 0 and still miss the important outcomes for 5 and 6. Structural coverage shows what code ran. Boundary tests check what the requirement says at its edges.

## Practice with an answer key

You can run only four checks before handing a booking limit fix to the release owner. Choose four and explain what you would leave pending.

<details>
<summary>One defensible selection</summary>

Submit 6 to confirm the reported fix. Submit 5 and 1 to exercise the allowed boundaries and the singular label. Submit 2.5 to check that whole-number validation survives. Leave blank, 0 and supported mobile browsers pending. If the release owner identifies blank inputs as a frequent customer problem, swap a lower-priority case and state the reason.

</details>

[ISTQB Foundation Level syllabus, section 4.2](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) · [Try the full test case suite](../test-cases/ticket-desk-suite.md)
