# Performance test types

| Type | Question | Example for a fictional booking service |
| --- | --- | --- |
| Baseline | What happens with very little traffic? | Measure one caller previewing a booking |
| Performance smoke | Is the script valid and does the service respond? | Run a few preview requests before increasing load |
| Average-load | Can it handle typical sustained traffic? | Simulate a normal registration period |
| Peak load | Can it handle a known busy period? | Replay the first five minutes of a workshop launch |
| Stress | How does it behave above expected load? | Increase demand within the agreed test ceiling and observe degradation |
| Spike | Can it handle a sudden step up or drop? | Model a link shared in a large group |
| Soak or endurance | Does performance drift over time? | Hold a representative load and track changes in resource usage |
| Scalability | Does the system handle more work after adding resources? | Repeat the same workload with different capacity allocations |
| Breakpoint | Where does the test environment stop meeting the target? | Increase in measured stages within an approved range |
| Volume | What changes when the stored data set grows? | Compare preview or listing behavior with a larger fictional database |
| Browser performance | What does one user experience on the page? | Measure loading and interaction on a representative device |

A browser performance recording includes rendering and interaction time. A protocol-level test measures requests and responses directly and makes it easier to run many concurrent requests. Pair them when the user-visible experience and service capacity both affect the release.

## Pick a test

Registration opens at 09:00. Previous launches had an abrupt increase followed by an hour of steady demand. Run a small smoke test first. Plan a spike for the initial surge and an average-load or peak-load test for the steady period. Add a soak if the team needs evidence that resource usage remains stable through a longer registration window.
