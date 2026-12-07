# Notification Gateway

Sends SMS and push messages. It is run by the platform team.

```
POST {NOTIFICATION_GATEWAY_URL}/messages
Content-Type: application/json

{ "to": "+48500000001", "body": "Your bag is reserved. Pickup code: 1234" }
```

| Response | Meaning |
| --- | --- |
| 202 | Accepted for delivery |
| 400 | Malformed message; do not send it again |
| 429 | Too many messages; back off |
| 5xx | Gateway trouble |

Known production behaviour:

- Median response is 120 ms. Once or twice a week it stops answering for several minutes and returns no error.
- Delivery is at-least-once. The same message can arrive twice.

There is no real gateway locally. The app serves a fake at `/api/dev/notification-gateway`. Set `FAKE_GATEWAY_DELAY_MS` and `FAKE_GATEWAY_FAIL_RATE` (0-1) in `.env` (see `.env.example`) to make it slow or make it fail.
