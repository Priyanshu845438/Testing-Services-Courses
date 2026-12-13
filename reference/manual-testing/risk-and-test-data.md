# Choose coverage when time is limited

If you have 30 minutes to test a booking limit change, the order of the checks matters. Use risk to decide what to run first. Describe a plausible failure, who it harms, and how likely it seems in this change. Where the likelihood is uncertain, say what would improve your estimate.

## Build a small risk register

| Risk | Why it matters | What to run now | Evidence still needed |
| --- | --- | --- | --- |
| Form accepts more than the workshop limit | Confirmation promises tickets beyond the rule. The changed logic makes this a likely regression. | Check 5 and 6 in the normal form. Repeat the original defect. | Whether real reservations enforce the same rule, if the product stores bookings. |
| User cannot recover after an invalid count | A customer may abandon the booking. | Enter 6 with the keyboard, correct to 2 and resubmit. | Screen-reader behavior and other supported browsers. |
| Message is clipped on a small screen | Customers on smaller phones may miss the result or the next action. | Use one small viewport and the most relevant available phone. | Specific devices you could not access. |
| Preview API responds differently from the form | A second consumer might present a different outcome. | Compare 5 and 6 on the API separately. | Any other service or app that implements its own rule. |

Some teams use numeric ratings for likelihood and impact. Calibrate scores or use a simple ranking that everyone can explain. A single critical failed flow can matter more than ten passing low-risk flows.

## Prepare data that survives repeat runs

- Use fictional values. Let the case say which inputs require a fresh page and which depend on a preceding result.
- For a persistent app, create identifiable records for the current run and arrange cleanup before adding more. Mark the owner, state and timestamps when they affect a decision.
- For time-sensitive cases, record the clock and time zone. Prefer a controlled clock or an approved environment setting when cutoff tests would otherwise be hard to repeat.
- Record the application version, browser, viewport and build mode. Report differences that could affect the result.
- Let failures preserve useful evidence without leaving unrelated accounts or records affected.

## Reduce environment combinations with a purpose

Suppose the product supports two browsers, two viewport sizes and two locales. Running all combinations takes eight sessions. These four cover every pair of factor values.

| Session | Browser | Viewport | Locale |
| --- | --- | --- | --- |
| 1 | Chromium | Narrow | English |
| 2 | Chromium | Wide | Hindi |
| 3 | Safari | Narrow | Hindi |
| 4 | Safari | Wide | English |

This is a planning example. The current Ticket Desk app displays English only. Pairwise coverage can miss a problem that appears only when Safari, a narrow screen and English are combined. Add that combination when usage, a recent bug or the requirement makes it important. [NIST combinatorial testing resources](https://csrc.nist.gov/projects/automated-combinatorial-testing-for-software)

## Practice with a second product

A fictional online shop changed its discount threshold from ₹999 to ₹1,000. Orders qualify when their pre-tax subtotal is at least ₹1,000. A code can be used once per account. Design separate checks for subtotal boundaries, repeated redemption and an account trying to redeem simultaneously from two sessions. Ask how the shop rounds fractional amounts and whether cancelled orders restore the code.

<details>
<summary>One starting set</summary>

If the product works in whole rupees, compare ₹999 and ₹1,000. Check a fresh account with an unused code, then try again after successful use. For simultaneous redemption, the expectation depends on when the offer is recorded and what the policy guarantees. Agree what should happen before treating any outcome as a product defect.

</details>

[Manual testing map](README.md) · [Cloud device coverage matrix](../cloud-devices/device-matrix.md)
