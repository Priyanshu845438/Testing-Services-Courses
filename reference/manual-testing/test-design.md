# Test design from a rule

Start with the behavior you can explain. Ticket Desk accepts whole numbers from 1 through 5. If a requirement leaves room for interpretation, write a question beside the case.

## Equivalence partitioning

Group inputs that you expect to behave alike. Select a representative from each group.

| Group | Representative | Expected |
| --- | --- | --- |
| Allowed whole numbers | 3 | Booking succeeds |
| Whole numbers below range | 0 | Range message |
| Whole numbers above range | 6 | Range message |
| Fraction | 2.5 | Whole number required |
| Missing | Blank | Range message |

Define groups to avoid counting the same value in two partitions. This table groups all fractions together. If the product handles fractions outside the range differently, split the group and add examples with their own expected behavior.

## Boundary value analysis

Test close to the points where behavior changes. With an allowed range of 1 through 5, two-value boundary coverage uses 0 and 1 at the lower edge and 5 and 6 at the upper edge. For a three-value check around an individual boundary value, test the value and both neighbors. If you treat 0, 1, 5 and 6 as the partition boundary values, combine their neighbors with those values to get −1, 0, 1, 2, 4, 5, 6 and 7. Use the step size and precision defined by your product.

## Decision tables

Use a decision table when a result depends on several conditions. Imagine a fictional saved booking feature requires a signed-in customer and a valid quantity.

| Signed in? | Valid quantity? | Expected outcome |
| --- | --- | --- |
| Yes | Yes | Save booking |
| Yes | No | Show a quantity error |
| No | Yes | Ask the customer to sign in |
| No | No | Ask which error should take precedence |

One row per meaningful combination helps the team see the gaps. In a larger table, collapse combinations only when the behavior truly matches.

## State transitions

A state is the current stage of an item. An event moves it into another stage. For a fictional booking lifecycle, reserve moves a new booking to **Held**, confirm moves **Held** to **Confirmed**, and cancel moves **Held** to **Cancelled**. Add tests for allowed moves and ask what should happen if someone tries to confirm an already cancelled booking.

## Other design techniques

- Error guessing uses experience to pick likely problem areas. Try a double click, a blank input after an error, or correcting the quantity while a result is visible.
- Checklist-based testing uses agreed reminders, such as checking labels and errors on every form.
- Pairwise testing chooses a set of combinations that covers each pair of values across factors such as browser, locale and viewport. Add explicit checks for important three-way combinations and the environments your users depend on.
- Scenario or use-case testing follows a person toward a goal. Include a normal path and a branch where the person corrects invalid input.
- Acceptance criteria spell out observable behavior. In Given/When/Then, Given describes the setup, When describes the event, and Then states what should happen.

## Practice

A workshop allows either 1 to 5 regular tickets or 1 to 2 accessible seating reservations. Sketch a decision table and choose the nearest invalid and valid numbers around each upper boundary. Ask how the app handles an empty selection.

<details>
<summary>Sample answer</summary>

Use one row per booking category and valid or invalid quantity. Start with 5 and 6 for regular tickets and 2 and 3 for accessible seating. Add a separate case for a blank category if the user can submit the form in that state.

</details>
