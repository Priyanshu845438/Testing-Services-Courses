# Standards and official documentation

Use the sources for definitions and current tool instructions. The Ticket Desk examples and exercises are course material.

| Source | What to look up | Course exercise |
| --- | --- | --- |
| [ISTQB Foundation Level syllabus v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) | Chapters 1–5 for principles, levels, static review, design and management | [Manual testing track](manual-testing/README.md) |
| [NIST combinatorial testing](https://csrc.nist.gov/projects/automated-combinatorial-testing-for-software) | Pairwise and higher-strength combinations | [Choose coverage](manual-testing/risk-and-test-data.md) |
| [W3C Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Preliminary review and the full criteria used for deeper evaluation | [Web form checks](manual-testing/browser-and-accessibility.md) |
| [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) and [OpenAPI](https://spec.openapis.org/oas/latest.html) | HTTP behavior, interface descriptions and response contracts | [API lab](api-testing/local-lab.md) |
| [Playwright best practices](https://playwright.dev/docs/best-practices) | User-visible assertions, isolation, locators and traces | [Automation lab](automation-testing/playwright-lab.md) |
| [OWASP ASVS](https://asvs.owasp.org/) | Choose application safeguards and turn them into verifiable requirements | [Access review](security-testing/control-review.md) |
| [Grafana k6 workload models](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/) and [thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/) | Workload shape and performance pass criteria | [Local load test](load-testing/local-k6-lab.md) |
| [OpenAI evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | Task-specific examples, repeatability and evaluation criteria | [AI evaluation exercise](ai-in-testing/evaluating-ai-products.md) |
| [BrowserStack App Live](https://www.browserstack.com/docs/app-live/getting-started) and [Firebase Test Lab](https://firebase.google.com/docs/test-lab) | Interactive device sessions and device-matrix runs | [Cloud device guide](cloud-devices/README.md) |

When researching a tool, start with its official guide, then check the version or supported environment in your own workspace. For a reported limitation, reproduce it with a small example and document the relevant settings. For a testing standard, use its terminology and map it to the product's scope before claiming coverage.
