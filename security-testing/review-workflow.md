# Plan a defensive review and report findings

Write the approved system scope, environment, accounts and testing period. Record who owns the service and agrees to receive findings. Agree which evidence can be stored and who can access it.

## Prioritize

Start with customer data, changes to access permissions and actions that are hard to reverse. Link each check to a rule or applicable control. When a control is absent from the design, record it as a design gap with the consequence it could have and the evidence you still need.

## Write the finding

| Field | Example |
| --- | --- |
| Control | Customer exports contain only approved booking fields |
| Evidence | A fictional export fixture included the internal support note field |
| Scope | Export flow on the reviewed staging build |
| Impact | Support notes could be distributed with a customer export |
| Suggested change | Limit export fields to the agreed list |
| Verification | Review a regenerated fictional export and confirm required fields remain |
| Status and owner | Open, booking platform team |

Keep confidential reports in the team's approved channel. Capture the minimum data required to explain the finding and remove raw credentials and personal details. Review the priority with the product and system owners.

## Retest

Confirm the original expected control on the fixed build. Try nearby legitimate actions so the change preserves valid users' access. Link the before and after evidence. Report any related gaps you could not verify because the team changed the test scope or environment.
