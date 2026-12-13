# AI-assisted testing workflows and prompts

## Turn requirements into checks

Paste a short approved rule and ask for a table. Review every expected result before copying the cases into your tracker. Ask questions separately when the rule leaves a gap.

```text
Rule: Ticket Desk accepts whole quantities from 1 to 5 inclusive.
Suggest at most eight cases in a table with input, expected result and reason.
Include each edge, a blank value and one fraction. Put unstated behavior in a
Questions section. Keep the expected values within the supplied rule.
```

Check that 5 appears as valid and 6 as invalid. If the assistant claims a booking history limit, remove the invented result and ask the product owner about the requirement.

## Turn observations into a report

```text
Here are fictional notes from build 12 in Chromium: entering 6 and submitting
showed "Booked 6 tickets." The requirement allows ticket counts 1 through 5.
Draft a bug title, steps, expected result and actual result. Keep my exact
observations. List reproduction frequency and browser version as unknown.
```

Read the title and steps as if you had never opened Ticket Desk. Add the actual build and browser version if the report lacks them. Keep unsupported root cause or frequency claims out of the report.

## Ask for synthetic data

Request rows with artificial IDs and state constraints. For a booking migration, ask for a small table with a valid row, duplicate ID, zero count and count at the maximum. Inspect the labels and values, then save the ones you accept as fixtures. Reuse the same fixture when you need to debug or compare runs.

## Explain a failing test

```text
The local browser trace shows this expectation and result.
Expected: Enter a whole number from 1 to 5.
Actual: Booked 6 tickets.
The input was 6. Suggest likely explanations and the smallest fact I can check
for each. Keep observations and hypotheses in separate columns.
```

First verify the URL and whether practice bug mode was enabled. Then compare the error with the rule. A trace gives better evidence about the observed page state than a suggestion from the model.

## Draft automation from one verified case

```text
Draft a single Playwright test in JavaScript for my local Ticket Desk.
Open "/", fill the field labelled "Number of tickets" with 5, press "Book
tickets", and check that the status reads "Booked 5 tickets."
Use the existing Playwright runner. Return code and a short explanation.
```

Compare the result with [the existing test suite](../../practice/tests/booking.spec.cjs). Review the locators and expected text. Try the check with a deliberately wrong expectation to confirm it can detect a difference, then restore the real expectation.

## Summarize a test run

Provide a small table with pass, fail and blocked results. Ask for a three-line release note that includes the biggest open risk and the build. Check that the assistant keeps blocked cases out of the passed and failed totals.
