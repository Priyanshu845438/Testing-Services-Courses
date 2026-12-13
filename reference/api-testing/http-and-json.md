# HTTP, JSON and request anatomy

An application programming interface (API) defines how programs exchange instructions and data. HTTP is one way to carry those messages. A request normally includes a method and a URL. It can also carry headers and a body.

| Part | Example | Meaning |
| --- | --- | --- |
| Method | `GET` | Read or retrieve a representation |
| Host and port | `127.0.0.1:4173` | Local practice server |
| Path | `/api/booking-preview` | The preview endpoint |
| Query parameter | `quantity=5` | A value sent as part of the URL |
| Header | `Accept: application/json` | The format the client would like |
| Body | `{"quantity":5}` | Example data a write endpoint might accept |

Other common methods include POST for submitting data or starting an operation, PUT for replacing a resource at a known address, PATCH for applying a partial change and DELETE for removing a resource. The API contract tells you what each endpoint actually does.

A response provides status, headers and usually a body. JSON supports strings, numbers, booleans, objects, arrays and null. The boolean `true` differs from the string `"true"`. Check the type when another program depends on it.

| Status | Common meaning |
| --- | --- |
| 200 | The request succeeded |
| 201 | The request created a resource |
| 202 | The service accepted work that may finish later |
| 204 | Success with no response body |
| 400 | The request has invalid input |
| 401 | Authentication is required or the supplied credentials are invalid |
| 403 | The service refused the action |
| 404 | The resource was unavailable at that address |
| 409 | The request conflicts with current state |
| 429 | The client sent too many requests for the agreed limit |
| 500 / 503 | Server error / service temporarily unavailable |

## Read one reply

`GET /api/booking-preview?quantity=5` returns 200 and `{"ok":true,"message":"Booked 5 tickets."}`. Check the status, the boolean and the message. A hypothetical reply that has status 200 but `"ok":"true"` disagrees with a contract that specifies a boolean.

[HTTP Semantics, RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)
