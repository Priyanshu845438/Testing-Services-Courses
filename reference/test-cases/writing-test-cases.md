# Write, review and maintain a test case

A scenario names the situation, such as “a customer submits an invalid number.” A case chooses a particular input and observable outcome. A script is a set of instructions or code that executes a case. A suite is a related collection of cases. A test run records what happened when someone executed selected cases on one build.

## Write one observable outcome

1. Identify the requirement, user action or risk. Give it a short ID if several people will refer to it.
2. Pick a specific data value and preconditions. “Start with a blank form” is useful when a previous result could change what you see.
3. Use action verbs. “Enter 6 and select Book tickets” gives a repeatable step.
4. Write what the tester should see. “The form shows ‘Enter a whole number from 1 to 5.’” is easier to evaluate than “Validation works.”
5. Add a cleanup step for tests that create records. Use records you can identify individually when runs overlap.
6. Keep actual results on the run record so they describe the build that was tested.

One test can have several assertions when they express the same outcome. For an API rejection, check the status and error fields together. Split a case if one failure makes it impossible to tell whether another independent behavior works.

## Pick a format

| Format | Good fit | Example |
| --- | --- | --- |
| Detailed case | Handoff or audit evidence | Include specific build, data and numbered steps |
| Checklist item | A familiar flow repeated frequently | Verify the quantity field has a visible keyboard focus indicator |
| Given/When/Then | Discussing acceptance criteria | Given a blank form, when I submit six, then I see the range error |
| Data-driven case | Same steps with different expected values | Submit quantities 0, 1, 5 and 6 |
| Exploratory charter | Investigating unknown problems | Explore recovery from incorrect entry under keyboard-only use for 15 minutes |

## Review a case

Give the case to someone who did not write it. Ask them to circle the first detail they would have to guess. Check whether two people would reach the same pass/fail decision, and whether the expected result comes from an agreed rule.

When behavior changes, link the updated case to the new requirement. Preserve results from older runs with their original expectations. Retire obsolete or duplicate cases and update the coverage map.

## Practice

Rewrite “Try the number field and make sure it works” into a detailed case. Use a number that shows the upper boundary and write down exactly what the tester should see. Then draft a second case for the nearest invalid quantity.
