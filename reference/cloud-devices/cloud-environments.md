# Check a cloud environment

Cloud infrastructure testing covers the environment that runs your application. Use a staging environment to check a real deployment and document which parts differ from production.

| Area | Example check |
| --- | --- |
| Deployment smoke | The new version reports healthy and completes a booking preview |
| Configuration | The app connects to the intended test database and shows the right release version |
| Infrastructure as code | A proposed change shows intended resources in a reviewed plan |
| Container or orchestration | A healthy instance becomes ready before traffic is sent to it |
| Scaling | Capacity adjusts during an approved workload and returns when demand falls |
| Resilience | A controlled dependency interruption produces a useful error and recovery |
| Restore and failover | A known fictional booking survives restore and a new one can be created |
| Observability | A failed request has a trace or event that operators can find |
| Environment parity | Test data and settings represent the scenarios that matter |
| Cost and capacity | A test in the approved environment stays within the team's quotas and budget |

## Recovery exercise

A staging service comes back in eight minutes. It restores bookings from a backup that is twenty minutes old. The team agreed to a recovery time objective (RTO) of ten minutes and a recovery point objective (RPO) of five minutes. The time target passes and the data target fails. Verify both with one known booking from before the incident and a new exercise booking after recovery.

## Report a deployment check

Include the build before and after the change, availability during the change and one business action that worked afterward. If rollback or restore was outside the scope, leave it as a separate item in the release evidence.
