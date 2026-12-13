# API testing types

| Type | What to verify | Example |
| --- | --- | --- |
| Functional, positive | A supported request returns the expected result | Quantity 5 previews a valid booking |
| Negative and boundary | Invalid or edge values are handled as defined | Compare 5 and 6 and check the different statuses |
| Schema | Response fields have agreed names, types and required values | `ok` is a boolean |
| Contract | A provider and a consumer still agree | Website's required fields remain available |
| Integration | Several services exchange data correctly | Booking event contains the same ID as the confirmation |
| Workflow | A sequence supports the intended user outcome | Create, read, cancel and then read a fictional booking |
| Authentication | The service recognizes valid identity according to policy | Compare permitted signed-in and signed-out flows |
| Authorization | The supplied identity has permission for the operation | Check the approved owner, guest and staff expectations |
| Idempotency | Repeating a request within the stated rules avoids duplicate effects | Same retry key creates one reservation |
| Compatibility | Existing consumers still work when the API evolves | An older app can read a supported API version |
| Pagination and sorting | Results stay complete and consistently ordered | Read two pages of fictional bookings and compare IDs |
| Error handling | Failures return stable, useful information | A missing quantity returns the agreed status and message |
| Rate limit | Usage limits and recovery match policy | Check configured limits and review a controlled test result |
| Reliability | A slow dependency or retry is handled predictably | A preview times out clearly after the agreed deadline |
| Performance | Latency, request rate and error levels meet goals | Compare p95 latency at normal and peak load |
| Data validation | Values are accepted and transformed according to rules | Reject fractions for ticket count |

## Choose where a case belongs

A status-code check is fast and useful at the API level. Keep a corresponding browser case if someone also needs to know whether the interface presents the API error clearly. Use a provider or contract test for field compatibility so failures point to the service agreement.

## Practice

A booking list promises a stable order by creation time and ID. Create six fictional IDs, including two with the same creation time. Design a two-page test that reports a duplicate and a missing ID separately. Ask what should happen if someone creates a booking between the page requests.
