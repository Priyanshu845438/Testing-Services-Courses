# Automation types and tool choices

| Layer or type | Useful for | Tools you may encounter |
| --- | --- | --- |
| Unit | Pure logic or isolated functions | Node test runner, pytest, JUnit, Vitest |
| Component | Rendering and interaction with one UI part | Testing Library, Playwright component testing where supported |
| Integration | Several pieces running together | Framework test runner, test database or container |
| API | A service's response and state changes | Playwright request, Postman, REST Assured |
| Contract | Agreements between consumers and providers | Pact or a schema validator |
| Web end-to-end | Critical flows in a browser | Playwright, Cypress, Selenium |
| Mobile end-to-end | An installed app on a device or emulator | Appium, Espresso, XCUITest, Maestro |
| Visual regression | Changes in a rendered screen | Playwright screenshots, dedicated comparison services |
| Accessibility | Automatable rules such as some missing names | axe-core plus manual checks |
| Performance | Latency and errors under representative traffic | k6, JMeter, Locust |
| Data validation | Uniqueness, expected schema and row quality | SQL assertions, dbt tests, Great Expectations |

Smoke and regression suites can have tests from any level. The terms describe when the tests run and what they cover. Teams often run a short smoke suite on a new build and a larger regression suite before release.

## Pick a good first test

Choose an important, stable rule with a clear result. The ticket range is a good candidate. Run the pure rule at unit level for quick feedback. Add browser coverage for one valid and one invalid flow because the form and result still need to work together.

Keep exploratory checks for unclear or changing behavior, such as whether a first-time customer understands the error. Automation can confirm that text exists. A person can judge whether the text helps.

## Choose tools by what you need to run

Match the supported browsers, operating systems, programming language and CI environment. Check how the team will debug failures and maintain test data. If you already have a reliable suite in one tool, test a single representative flow before planning a migration.
