# Defensive security testing types

| Method | Where the evidence comes from | What to look for |
| --- | --- | --- |
| Threat modeling | Data-flow diagrams, trust boundaries and user roles | Sensitive information moves between parties with different permissions |
| Secure code review | Source and tests | Ownership checks live where actions are authorized |
| Static application security testing | Analysis of source or compiled artifacts | Dangerous patterns that deserve human review |
| Software composition analysis | Dependency manifests and lockfiles | A package or version needs investigation or an update |
| Secret scanning | Approved repositories and build logs | Sensitive credential material has landed where it should not |
| Dynamic assessment | Behavior of an approved running application | Observed behavior matches the agreed controls |
| Interactive analysis | Instrumentation and observations during a test run | A finding can be tied to the code flow or runtime behavior |
| Infrastructure and configuration review | Cloud policies, settings and deployment definitions | Environment access, logging, encryption and backup permissions match the design |
| Authentication and session testing | An account lifecycle and policy | Sign-in, sign-out and expiry behave as agreed |
| Authorization testing | A role and ownership matrix | Each persona sees only the permitted fields and actions |
| Privacy and data handling review | Data inventory, evidence samples and retention settings | Collection, exports and deletion match the product's approved privacy requirements |
| Logging and alert review | Approved event logs and sample incidents | Important events are recorded with redacted details and an owner |
| Penetration assessment | A scoped exercise run by an authorized specialist | Findings describe confirmed impact and a fix that can be verified |

Tool output is a starting point. A dependency alert names a potentially affected version. Check whether the deployed version is in scope, what input or feature it affects, and which team can fix it. Record uncertainty when you have only static evidence.

## Start with one flow

Write down who may create, view, or cancel a booking. List which fields the team considers private. Draw a box for the browser, booking service and data store. Mark where a person’s identity is checked, where permissions are decided and where the result is logged. Compare that diagram with the current design and record the unanswered questions.
