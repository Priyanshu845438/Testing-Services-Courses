# Review booking controls

The exercise uses a fictional saved-booking service. Ticket Desk has no account system. Use this as a design and acceptance review with two fictional customers, one staff member and one guest.

## Access matrix

| Persona | View their booking | View another customer's booking | Cancel a booking | Fields they can see |
| --- | --- | --- | --- | --- |
| Guest | Sign-in required | Sign-in required | Sign-in required | Public information |
| Customer A | Allowed for A | Denied for B | Allowed for A before the cutoff | Their booking details |
| Customer B | Allowed for B | Denied for A | Allowed for B before the cutoff | Their booking details |
| Support staff | Allowed by role when handling a request | Allowed by role when handling a request | Confirm policy | Only fields necessary for support |

Review the interface and service rules together. Hiding a Cancel button helps the interface guide the customer. The service also needs to enforce the permission when it receives the action.

## Check session and data expectations

- Ask what should happen after sign-out, expiry and password reset. Write acceptance criteria for actions that were already open in another tab.
- Look at a fictional export and mark fields needed for the business task. Ask why the remaining fields are present.
- Review a sample error and log record. Identify the event, action and ID needed to investigate. Remove session tokens and customer data from the example.
- Compare the approved retention period with the system's deletion schedule. Use fictional old records to demonstrate the expected outcome in a test environment.

## Practice

The product says a customer can cancel only before 18:00 on Friday. Add cases for an owner at 17:59 and 18:00 and a staff member during a support request. State the service time zone. Record the staff result as a requirement question until the team answers it.
