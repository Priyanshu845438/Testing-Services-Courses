# Run checks on GitHub

**Goal** · Find out which check failed in an automated run. About 15 minutes.

**Continuous integration (CI)** runs checks when the team changes code. **Continuous delivery (CD)** keeps a tested change ready to release. The practice workflow runs tests when someone pushes or opens a pull request.

## Try it

Open [the course workflow](../.github/workflows/course-checks.yml). Find the lines that install dependencies, install Chromium, run tests, and save the report. On your GitHub fork, open **Actions → Course checks → Run workflow** if Actions are enabled. Open the run, choose the job, and find the test output. You can also use the local report from the previous lesson.

<details>
<summary>How do I read a failure?</summary>

Read the failing step first. If browser installation failed, investigate setup. If the tests ran and an assertion failed, compare expected and actual results in the uploaded report. Use the trace to check whether you need to fix the app, the test, or its environment.

</details>

[Playwright CI documentation](https://playwright.dev/docs/ci-intro)

[← Previous lesson](06-automate-a-check.md) · [Course map](README.md) · [Next lesson →](08-finish-the-project.md)
