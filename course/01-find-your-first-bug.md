# Manual testing

**Goal** · Try a feature yourself and record what happened. About 20 minutes.

Open [Ticket Desk](../practice/index.html) from your downloaded course folder. The rule says you can book **1 to 5 whole tickets**. A **test case** is a repeatable check with a specific result you expect.

| Enter | Expected | Why try it? |
| --- | --- | --- |
| 1 and 5, separately | Booking succeeds | Both ends of the allowed range |
| 0 and 6, separately | A message explains the rule | Just outside the allowed range |
| 2.5 and blank, separately | A message explains the rule | Fractional or missing input |

Testing around the edges is called **boundary testing**. Grouping inputs that should behave alike is called **equivalence partitioning**. For example, 2 and 3 are both ordinary valid counts.

## Try it

Run the checks and note the actual result beside each. Next, add `?bug=1` to the end of the app address and try 6 again. The page has a practice bug in this mode. Write a report someone else could reproduce.

<details>
<summary>See a sample bug report</summary>

**Title** · Ticket Desk accepts 6 tickets when the limit is 5.

**Steps** · Open Ticket Desk with `?bug=1`, enter 6, then choose **Book tickets**.

**Expected** · The page says “Enter a whole number from 1 to 5.”

**Actual** · The page says “Booked 6 tickets.”

**Impact** · A customer can exceed the stated booking limit. Include the browser and version you used so another person can repeat the check.

</details>

Remove `?bug=1` and repeat the same steps to confirm the normal page rejects 6. Then try 5 to check that a nearby valid booking still works. Rechecking existing behavior after a change is **regression testing**.

## Testing on a team

| When | What you do |
| --- | --- |
| Before building | Agree on the expected behavior and ask what is still unclear |
| After a change | Run one quick check of the main action, then test the riskiest cases |
| While exploring | Pick a goal, such as “check how people recover from bad input,” then follow what you observe |
| Before release | Share what passed, what failed, and what still needs checking |

**Severity** is how much harm a bug causes. **Priority** is how soon the team plans to fix it. A typo may have low severity and still be urgent if it appears in tomorrow’s launch announcement.

Continue with [manual testing foundations](../reference/manual-testing/foundations.md), [testing types and levels](../reference/manual-testing/testing-types.md), or the [full manual testing track](../reference/manual-testing/README.md).

[Course map](README.md) · [Next lesson →](02-test-a-website.md)
