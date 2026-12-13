# Use AI to help test

**Goal** · Save time drafting checks while keeping the expected results tied to the real requirement. About 20 minutes.

**Share a rule → Review the suggestions → Run the checks → Record evidence**

| When you need to… | Ask AI to… | You check… |
| --- | --- | --- |
| Find missing test cases | Suggest normal, edge, and invalid inputs | Each expected result follows the rule |
| Write a bug report | Turn your notes into short reproduction steps | A teammate can reproduce the result |
| Make practice data | Create fictional examples with clear labels | The examples cover the cases you intend |
| Understand a failure | Explain an error and suggest the next fact to check | The report or trace supports the explanation |
| Draft an automated test | Convert one verified manual case into Playwright | It passes for correct behavior and fails when that behavior breaks |

## Try it with or without AI

Paste this into an approved AI assistant, or use the sample draft below.

> Ticket Desk accepts whole numbers from 1 to 5 inclusive. Suggest six inputs to test. Show Input, Expected result, and Why. Mark any missing requirement as a question. Use only the booking rule above.

<details>
<summary>Use this sample AI draft</summary>

| Input | Suggested result |
| --- | --- |
| 1 | Accept |
| 5 | Accept |
| 6 | Reject |
| 2.5 | Reject |
| Blank | Reject |
| 3 | Reject when the user has booked before |

</details>

Find the unsupported result, correct it, and run the cases on the practice app. Try a second prompt with your own bug notes.

> Format these fictional test notes into Title, Steps, Expected, and Actual. Keep my observed facts. Put any missing evidence under Questions.

<details>
<summary>Check your answer</summary>

The booking rule says 3 is valid and gives no booking history rule. Use “Accept” for 3 and ask separately whether repeat bookings have limits. Add 0 if your suggested checks missed the bottom of the range.

</details>

Use fictional data or approved, redacted examples. Keep credentials, customer details, production logs, and private screenshots out of chat. Read generated code before running it, and run it against the local practice app. Use your observed result as the evidence for a pass or fail.

[AI in testing reference and prompts](../reference/ai-in-testing/README.md)

[Optional · Test an AI product](../reference/ai-in-testing/first-ai-evaluation.md)

[← Previous lesson](03-test-with-a-keyboard.md) · [Course map](README.md) · [Next lesson →](05-test-an-api.md)
