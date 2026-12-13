# Test an API

**Goal** · Tell whether a service accepted a request by reading its reply. About 20 minutes.

An **API** is a way for programs to talk to each other. A **request** asks for something. A **response** tells you what happened. Ticket Desk includes a separate practice endpoint that previews a booking without saving it.

| Request | Status | Response |
| --- | --- | --- |
| `GET /api/booking-preview?quantity=5` | `200` · OK | `{"ok":true,"message":"Booked 5 tickets."}` |
| `GET /api/booking-preview?quantity=6` | `400` · Invalid input for this endpoint | `{"ok":false,"message":"Enter a whole number from 1 to 5."}` |

**JSON** is the format used here to send fields such as `ok` and `message`.

## Try it

Use the table for a no-install exercise. For a live check, install [Node.js 24 LTS](https://nodejs.org/en/download), open a terminal in the `practice` folder, and run `npm start`. Open [the preview for five tickets](http://127.0.0.1:4173/api/booking-preview?quantity=5). Change 5 to 2.5. In browser developer tools, open **Network** and reload to see the status. Press **Ctrl+C** in the terminal when done.

<details>
<summary>What should I see for 2.5?</summary>

The status is 400, `ok` is false, and the message explains that a whole number is required. Check all three because a service can return a useful message with an incorrect status.

</details>

[API testing reference and labs](../reference/api-testing/README.md)

[← Previous lesson](04-use-ai-to-help-test.md) · [Course map](README.md) · [Next lesson →](06-automate-a-check.md)
