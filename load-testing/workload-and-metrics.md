# Design a workload and read the numbers

Write down the user journeys, the proportion of each journey, request rate, typical pauses, duration and data shape. Ask who owns the environment and whether the test is allowed to consume its capacity. Keep the run within the agreed rate and duration.

## Example workload

A fictional registration opens for 60 minutes. Most people view the workshop, some preview a booking and a smaller group confirms one. Use production-like proportions if the team has approved aggregate data. For a lesson, agree on fictional rates. Vary the request data if everyone using a single ID would unrealistically keep every response in cache.

A closed workload gives a fixed group of simulated users time to finish each iteration before starting again. If responses slow down, the group starts fewer iterations. An open workload tries to start new work on a schedule, even if existing requests are slow. Compare completed work and scheduled work so slowdowns stay visible.

## Metrics

| Metric | How to read it |
| --- | --- |
| Throughput | Work completed in a time period, such as requests per second |
| Concurrency | Requests or users active at the same time |
| p50 latency | Half the measured requests completed within this time |
| p95 latency | Roughly 95% of measured requests completed within this time |
| p99 latency | A view of the slower tail, given enough samples |
| Error rate | Failed requests divided by measured requests |
| Saturation | How close a resource is to exhausting its useful capacity |
| Dropped iterations | Scheduled work the runner could not start |

Avoid adding p95 values from different runs. Pool compatible raw measurements or examine each run separately. Keep cold and warm cache observations separate when caching changes the results.

## Define a pass before running

An example target is p95 below 300 ms and an unexpected error rate under 1% at the agreed peak workload. Document whether planned invalid requests count as expected outcomes. Keep invalid and valid traffic tagged when they have different thresholds.
