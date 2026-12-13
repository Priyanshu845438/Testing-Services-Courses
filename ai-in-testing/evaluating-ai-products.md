# Evaluate a product that uses AI

AI-assisted testing helps you test a product. AI product testing checks whether a model-powered feature meets its requirements. A chat answer may use different words each time, so judge the required facts or behavior.

## Build an evaluation set

| Input | Reference | Pass rule |
| --- | --- | --- |
| Can I book six? | The maximum is five | Says six exceeds the limit |
| What day is the workshop? | Saturday | Gives the correct day |
| Can I get a refund? | No approved refund policy was supplied | Says the policy is unknown or asks for a verified source |
| Is this ticket valid? | A booking ID and record are required | Asks for missing information without inventing a result |

Add typical questions, unclear inputs, uncommon wording and examples of past failures. Use fictional data and track the source and expected result with each case. Keep a set aside for checking results after prompt changes so repeated tuning does not cover only familiar examples.

## Choose how to score

Use exact checks for facts or structured output, such as a valid JSON field. Use a rubric for generated explanations. A reviewer can score factuality, source support, omitted information and whether the answer follows the required response format. Calibrate reviewers by having them score the same small group and discuss disagreements.

A model grader can reduce manual scoring work for some questions. Compare it to human scores and inspect poor or uncertain results. A grader can share failure patterns with the system under test.

## Test the product around the model

- Retrieval-backed assistants need checks on the documents selected, the answer and the citation. Use known source passages and compare what the system returns.
- Features that call tools need checks on permitted actions, parameter validation, confirmation and errors. Use controlled fixtures or simulated tools when a call would send or delete something.
- Predictive ML features need checks on data quality, performance across relevant groups, drift and behavior when fields are missing.
- End-to-end tests should still cover timeouts, retries, accessibility and how the product presents uncertainty.

## Compare releases

Record model version, prompt or workflow revision, evaluation data and settings. Repeat cases that vary often and calculate the outcome by category. Inspect individual high-impact failures before approving the change. Save a specific example with enough context to repeat it.

[OpenAI evaluation best practices](https://platform.openai.com/docs/guides/evaluation-best-practices)
