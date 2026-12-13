# Choose a deeper testing technique

**Goal** · Pick a technique based on the problem you want to catch.

| What might go wrong? | Useful check |
| --- | --- |
| The booking service renames a field the website reads | **Contract** · Verify that both sides agree on the request and response |
| The booking button moves off-screen after a style change | **Visual regression** · Compare a new screenshot with an approved one |
| An automated test passes even when the booking rule changes | **Mutation testing** · Change one rule and see whether a test catches it |
| An interruption leaves the service unavailable | **Recovery testing** · See how quickly the service and its data come back |

## Try it

A website expects the API to return `ok`, but the service starts sending `success` instead. Choose one technique and describe what you would check.

<details>
<summary>Check your answer</summary>

Use a contract check. Send a valid quantity and verify that the response contains the agreed boolean field `ok`. Arrange for the check to run before either side releases changes to that field.

</details>

[Back to the course](../../README.md)
