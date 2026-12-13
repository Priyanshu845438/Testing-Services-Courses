# Contracts, events and multi-step workflows

## REST and OpenAPI

A REST-style API usually exposes resources through URLs and uses HTTP methods to act on them. An OpenAPI description can specify paths, inputs, accepted media types and possible responses. Validate examples against the document and against the server. If the two disagree, ask which contract the consumer should follow.

For Ticket Desk, the API agreement should say that `quantity` is required for this preview, identify the allowed values, and show both 200 and 400 response schemas. The UI itself uses the same booking rule in browser JavaScript. The practice API is a separate way to exercise that rule.

[OpenAPI specifications](https://spec.openapis.org/oas/latest.html)

## GraphQL and gRPC

GraphQL lets a caller request the fields it needs. A response can contain both data and errors. Include field selection, variable validation, partial errors and rules about which fields each role can see.

gRPC commonly defines services and message types with Protocol Buffers. Check compatible schema changes, expected status codes, deadlines and streaming behavior if the service streams results. Plan a test with a client that understands the protocol.

## Webhooks and asynchronous work

A webhook sends an event to another system, often after the original request returns. Agree on the expected event, ID, delivery retries, duplicates and ordering. A queue may process events later. Record the expected time window and stop the test with a useful message if the event never arrives.

For a fictional `booking.confirmed` event, check that its booking ID matches the original confirmation and check what happens when the same event arrives more than once. Use isolated event IDs so other tests cannot satisfy your assertion.

## Create, read and clean up

Use unique fictional data. Check the returned ID, read it back and compare the fields that matter. If a runner retries the test or two runners start together, they should avoid editing one another's records. Clean up only data created by the current run.

## Practice

A service returns 202 for a confirmation email. The send can be queued for up to 30 seconds. Write one check for the acceptance response and a second for the confirmed event. Give the second check a deadline and define which booking ID you are waiting for.
