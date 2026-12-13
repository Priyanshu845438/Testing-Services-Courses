# Software testing course · 2026

Learn software testing with Ticket Desk, a small booking app with a bug you can reproduce. Start with the short lessons or look up a topic in the detailed reference. The first exercises run in a browser. Coding and AI accounts are optional.

## Start here

| Lesson | What you’ll do | Time |
| --- | --- | --- |
| [1. Manual testing](01-manual-testing.md) | Test a booking rule and write a bug report | 20 min |
| [2. Test a website](06-web-ui-testing.md) | Check the same feature on a small screen | 15 min |
| [3. Accessibility](12-accessibility-compliance-testing.md) | Complete a booking using only your keyboard | 15 min |
| [4. Use AI to help test](14-ai-assisted-testing.md) | Draft test ideas and catch a made-up requirement | 20 min |
| [5. Test an API](03-api-testing.md) | Read a response and check what a service returns | 20 min |
| [6. Automate a check](02-automation-testing.md) | Run and edit your first browser test | 30 min |
| [7. Run checks on GitHub](08-cicd-devops-testing.md) | Read a test run and find a failure | 15 min |
| [8. Finish a mini project](capstone.md) | Put together a small testing portfolio | 30 min |

Each lesson includes an example, a short task, and an answer you can reveal. To start the hands-on work, download and extract the repository using **Code → Download ZIP** on GitHub. Open `practice/index.html` in your browser. For a quick try, enter **2** and choose **Book tickets**.

## Detailed reference

| Folder | What you can learn and practice |
| --- | --- |
| [Manual testing](manual-testing/README.md) | Test levels, functional and non-functional types, exploratory testing, smoke, sanity, regression, test design and release reporting |
| [Test cases](test-cases/README.md) | Write and review cases, copy templates, run a worked suite and map coverage to requirements |
| [API testing](api-testing/README.md) | HTTP and JSON, positive and negative tests, schema and contracts, REST, GraphQL, gRPC, webhooks, curl and Postman |
| [Automation testing](automation-testing/README.md) | Test layers, Playwright, debugging, reusable fixtures, flaky tests and GitHub Actions |
| [Defensive security testing](security-testing/README.md) | Threat modeling, reviews, authorization, sessions, data handling and reporting |
| [Load and performance testing](load-testing/README.md) | Smoke, baseline, load, stress, spike, soak and scalability, with a local k6 exercise |
| [AI in testing](ai-in-testing/README.md) | Copyable prompts, generated case review, debugging, safe team workflows and AI product evaluations |
| [Cloud devices](cloud-devices/README.md) | Where to access remote browsers and real phones, how to upload and run apps, device coverage, troubleshooting and cloud environment checks |

## Short specialist lessons

| Topic | Short lesson |
| --- | --- |
| Speed and reliability | [Performance](04-load-performance-testing.md) · [Cloud and recovery](06-cloud-testing.md) |
| Devices and data | [Mobile](09-mobile-app-testing.md) · [Data and databases](10-data-database-testing.md) |
| Safety and AI quality | [Defensive security checks](05-security-testing.md) · [Testing AI products](07-ai-ml-testing.md) |
| Working across teams | [Contracts, visual checks, and more](13-advanced-niche-testing.md) |

## Practice tools

- [Ticket Desk](practice/index.html) opens directly from your downloaded folder.
- Run `npm start` for the [local API lab](api-testing/local-lab.md). Stop it before launching the Playwright suite.
- Run `npm ci`, `npx playwright install chromium`, and `npm test` from the repository root after installing Node.js 24.
- Use the [local k6 lab](load-testing/local-k6-lab.md) after installing k6.

[MIT License](LICENSE)
