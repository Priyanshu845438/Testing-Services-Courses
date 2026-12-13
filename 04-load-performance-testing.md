# Performance testing

**Goal** · Describe what “fast enough” means before you measure it.

A page can return the right result and still feel slow. **Load** means the amount of activity the system must handle. **Latency** means how long one request takes.

## Try it

Imagine a team wants at least 95 out of 100 booking previews to finish within 300 milliseconds during a workshop launch. A controlled test under the agreed launch load produced 93 responses within 300 ms, six slower responses, and one error. The team also requires zero errors in the trial. Decide which targets passed.

<details>
<summary>Check your answer</summary>

Both targets failed. Only 93 responses met the time target, and there was one error. Share both numbers along with the test environment and load. Ask the team to define how many people or requests the launch load represents before repeating the test.

</details>

[Load testing types and lab](load-testing/README.md)

[Back to the course](README.md)
