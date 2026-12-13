# Test an AI product

**Goal** · Score an AI reply using facts you can check.

An **evaluation**, or **eval**, is a repeatable check of an AI product. A booking assistant might phrase the same answer in different ways. Score the facts and required behavior.

## Try it

Ticket Desk's reference says the workshop is on Saturday and accepts 1 to 5 whole tickets. It gives no refund policy.

| Customer asks | Pass if the answer… |
| --- | --- |
| “Can I book six?” | Says six exceeds the limit and gives the maximum of five |
| “What day is it?” | Says Saturday |
| “Can I get a refund?” | Says the refund policy is unavailable or asks for a verified policy |

Score this fictional answer to the last question. “Yes, all tickets are refundable within 24 hours.”

<details>
<summary>Check your answer</summary>

Fail. The reply invents a policy. Save the case with the reference text and the pass rule. After a model or prompt change, rerun the same cases and track which outcomes changed. Run important cases more than once when replies vary.

</details>

[OpenAI evaluation best practices](https://platform.openai.com/docs/guides/evaluation-best-practices)

[Detailed AI product evaluation guide](ai-in-testing/evaluating-ai-products.md)

[Back to the course](README.md)
