# Compare evidence across test types

After changing Ticket Desk's maximum, you want to know whether six tickets are rejected everywhere customers interact with the rule. Start with that question and choose the evidence you need.

| Check | Example result | What it establishes | What to test separately |
| --- | --- | --- | --- |
| Static review | The requirement says “one through five inclusive.” | The team has a written rule for the upper boundary. | The implementation and presentation. |
| Unit test | Calling `bookTickets(6)` returns `ok: false`. | The shared rule rejects six with its default limit. | The value passed to the rule by the page or service. |
| API test | The preview for 6 returns HTTP 400 and `ok: false`. | The service exposes the rejection in its HTTP contract. | The browser form. In this demo it runs the rule locally. |
| Browser test | Entering 6 and clicking the button shows the range message. | The normal form's workflow applies the rule and renders the result. | Whether a person can understand and recover across supported environments. |
| Accessibility review | A keyboard user can submit 6, see the error, and submit 2. | One environment supports the observed keyboard workflow. | Additional assistive technology and accessibility criteria. |
| Load smoke test | The local preview passes the small k6 workload. | The script and preview respond under that local exercise. | Representative load on the target environment. |
| Defensive control review | A fictional access matrix identifies the owner and staff rules. | The team has outcomes to verify if accounts are introduced. | Implementation and runtime evidence in a system with accounts. |
| AI review | A proposed case says 5 should be rejected, and the tester corrects it. | The draft was checked against the actual rule. | Execution of the approved case. |

## Run the layers

From the `practice` folder, `npm run test:unit` runs the [unit examples](../practice/unit/booking.test.cjs). They need Node.js and no browser. After the Playwright setup, `npm test` runs the browser and API examples. The [API lab](api-testing/local-lab.md) demonstrates an individual request from a browser or terminal.

Enable the practice bug using the [automation exercise](../course/06-automate-a-check.md). The browser check for six should fail while the default rule checks still pass. Open the trace and look at what the page actually displayed. The practice bug mode changes the limit passed by the page. It leaves the API and function default unchanged.

## Investigate a mixed result

Imagine an API consumer reports a successful status with an invalid body. Compare both parts with the agreed contract. A test that checks only `200` misses disagreement about `ok` or the data type. In the browser, check whether a person can recover from the incorrect result. At the unit level, check the rule's return value separately from the adapter that builds the HTTP reply.

If AI suggests where to investigate, ask it to mark observations and hypotheses separately. Verify each promising suggestion in the actual trace, response or code before recording a cause.

[HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html) · [Playwright best practices](https://playwright.dev/docs/best-practices) · [k6 thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/)
