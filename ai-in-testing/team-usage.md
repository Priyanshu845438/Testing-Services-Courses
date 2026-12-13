# Use AI with a testing team

| Keep in the prompt | Keep in the approved workspace |
| --- | --- |
| Public requirements and practice rules | Customer records and personal details |
| Fictional inputs and anonymized counts | Raw production logs and screenshots with private data |
| A minimal sanitized error | Tokens, session cookies and passwords |
| Agreed expected outcomes | Private code or documents when the AI tool is not approved for them |

Follow the workspace's data policy. Redact names, emails, IDs and URLs when sharing a question outside the system that owns the evidence. Replace values with realistic fictional stand-ins if the exact values are unnecessary.

## Measure whether the workflow helps

Pick a small comparable task, such as designing ten cases from a rule. Time the manual draft and the AI-assisted draft including review. Count usable cases, cases needing corrections and missed scenarios. Note any specific benefit, such as clearer reproduction steps, and any cost, such as extra effort checking AI-generated code.

## Record evidence

Save the approved case and actual test result in the team's tracker. Add the AI prompt or suggestion only if it helps someone understand a decision. For an AI product eval, record the model and settings because they can affect reproducibility.

## Exercise

Give the same Ticket Desk rule to two people. One writes cases manually and one uses the [case prompt](prompt-workflows.md). Swap the results and check coverage around the lower and upper bounds, blank input, decimal input and error recovery. Compare review and execution time along with the number of accepted cases.
