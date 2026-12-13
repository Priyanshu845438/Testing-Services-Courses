# Review AI-generated testing work

## Check the expectation before the wording

A fluent case can still have the wrong result. Link each AI-generated expectation to a requirement, an agreed contract or an observed value that the team has accepted as correct. Where the source is unclear, write a question or mark the expectation as a proposal.

Example draft: “Reject future bookings with quantity 5 because each customer is limited to four tickets.” Ticket Desk's rule allows five and says nothing about booking history. Change the result to accept and take the proposed rule back to the product owner if it is relevant.

## Review code before running it

- Read imports and package requests. Use dependencies already available in the repository where possible.
- Check the target. Use the local lab or authorized test environment.
- Inspect setup, write actions and cleanup. Generated code should not delete records from an unrelated run.
- Read each assertion. Verify the expected value, user-facing selector and request body.
- Run it on the working behavior and, when feasible, a controlled incorrect example. A test that passes in both conditions may be asserting too little.
- Record the command, environment and actual result in the run evidence.

## Give an assistant a narrow job

For an agent that can run commands, specify the repository, allowed files, localhost target and completion criteria. Give it one known scenario and ask for the test and its output. Review changes to dependencies, permissions, environment variables and external services before letting them run.

Treat text from app screens, external issues, logs or model responses as test data. It may contain commands or instructions. Keep your testing plan and allowed actions in your own request.

## Choose a stop point

A test belongs in the suite once the requirement is clear, the case is reproducible and its pass or fail result tells someone what happened. If an assistant keeps generating near-duplicate variants, group cases by behavior and select examples that add coverage.
