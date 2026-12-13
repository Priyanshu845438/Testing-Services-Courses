# Review a requirement before testing

Static testing examines material without executing the software. A tester can review a requirement, design, test case or code change. Ask whether the work is understandable, complete enough to use, and consistent with the other material the team relies on.

## Turn a story into examples

A fictional product owner requests “Customers can cancel a held booking before the cutoff.” This is a proposed feature for the paper exercises. The Ticket Desk practice app has no saved bookings or cancellation.

Ask:

- What is a held booking and how long does it stay held?
- Which time zone defines the cutoff? What happens at the exact cutoff?
- What can the owner, support staff and a signed-out visitor do?
- What does the customer see if the booking is already cancelled?
- Does cancelling release a seat immediately, and what evidence would show that?

A useful acceptance criterion uses an observable example. “Given an owner with a held booking, when they cancel at 17:59 in the workshop time zone before an 18:00 cutoff, the booking becomes cancelled and the available seat count increases by one.”

For an 18:00 attempt, first agree whether “before” means earlier than 18:00. Write an example for the exact time after the owner confirms the wording. Include the clock precision and the chosen time zone in the requirement.

## Run a review in five steps

1. Agree what you are reviewing and what decision it needs. Share a revision or link.
2. Have each participant read it and collect specific questions or inconsistencies.
3. Discuss issues and identify what needs a decision, clarification or change.
4. Assign follow-up. Record the accepted wording next to the story or check.
5. Verify that the revision addresses the issue. Update related cases and estimates.

| Review style | Useful for |
| --- | --- |
| Informal review | A quick second opinion on a case or requirement |
| Walkthrough | The author explains the design and reviewers give feedback together |
| Technical review | People with relevant expertise examine correctness and reach a decision |
| Inspection | A structured review with defined roles, preparation and tracked findings |

## Use a short checklist

| Ask about | Example |
| --- | --- |
| Rules and boundaries | Is the maximum inclusive? Is zero a valid value? |
| State and roles | What can someone do after the booking is cancelled? |
| Errors and recovery | Can the user correct the issue without re-entering unrelated data? |
| Compatibility | Which supported environments need their own evidence? |
| Data and dependencies | Is a controlled test fixture or a supporting system needed? |
| Evidence | How can a tester tell the result occurred, and what does it mean for release? |

## Practice

A story says, “Customers get a confirmation quickly.” Bring two questions and one example to a review. Include what event starts the timer, what event ends it and what “quickly” means. Keep the proposed timing separate from the agreed requirement.

[ISTQB Foundation Level syllabus, chapters 3 and 4](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) · [Manual testing map](README.md)
