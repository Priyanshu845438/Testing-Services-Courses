# Diagnose and report performance results

Record start time, application build, environment and workload. Include the target and the measured result for each critical flow. Link the raw result and monitoring window if somebody else will investigate.

| Observation | What to compare next |
| --- | --- |
| Latency rises as active requests grow | Application CPU, database connections and queue wait time |
| Throughput flattens below the target | Runner capacity, server limits and saturation in downstream services |
| Only one endpoint slows down | The database or external services touched by that endpoint |
| Errors rise while the test runner stays healthy | Error category, application logs and timeout settings |
| Latency increases after a long steady run | Memory, storage, connections and recurring maintenance |
| All paths slow at once | Shared environment, node resource pressure, network or load generator capacity |

A correlation tells you where to look. To verify a suspected bottleneck, repeat the same workload after making one relevant change. Record when the change happened and compare the same time windows.

## Sample release note

“Staging handled 80 preview requests per second for five minutes. The p95 target was 300 ms and the result was 385 ms. Unexpected errors were 0.4% against a 1% limit. Database wait time increased during the slow period. We need another run after checking the query and connection pool.”

Keep the performance result separate from functional failures. A fast response that reports the wrong ticket count still fails the booking requirement.
