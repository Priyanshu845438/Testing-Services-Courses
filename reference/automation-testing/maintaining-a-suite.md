# Suite design, fixtures and CI

A fixture prepares an environment or resource for a test. Playwright's `page` fixture gives a test a browser page. A team fixture might create a fictional account or reset test data. Keep setup that changes state scoped to its test or worker.

## Patterns that help over time

| Pattern | Example | Use it when |
| --- | --- | --- |
| Arrange, act, assert | Open form, book 2, check the result | Most individual cases |
| Data-driven cases | Run the same check for 0, 1, 5 and 6 | Input and expected output vary while behavior stays understandable |
| Page object | Give a stable sign-in flow a small helper | Several tests repeat the same actions and the abstraction reads clearly |
| Test doubles | Replace an email or payment provider with a controlled response | You need repeatable behavior or a safe way to test an external failure |
| Isolated state | Give each run a unique test record | Cases may run together or retry |
| Role-based locators | Find the button by name and role | A stable user-visible control identifies the action |

Keep one real integration check for important boundaries if most tests use a double. Avoid creating abstractions around single-use steps. Give failing assertions an expectation tied to a user or service contract.

## Read CI results

The [course workflow](../../.github/workflows/course-checks.yml) installs exact dependencies from the lockfile, installs Chromium, runs tests, and retains the HTML report. Investigate setup failures before test logic. Review failures against the correct commit and environment.

Flaky tests can fail or pass without a relevant change. Check shared data, unstable selectors, timing and external dependencies. Use retries to collect evidence when the team needs them. Track the failure separately until somebody fixes it.

## Expand the browser matrix

Start with the browser already in the repository. Add Firefox and WebKit to a separate job when browser differences are relevant. Enable a mobile viewport for fast layout feedback. Run a real-device session when touch, mobile Safari, sensors or native keyboards affect the feature.

[Playwright CI](https://playwright.dev/docs/ci-intro) · [Playwright projects](https://playwright.dev/docs/test-projects)
