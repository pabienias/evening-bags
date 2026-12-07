// Local stand-in for the Notification Gateway. See NOTIFICATION_GATEWAY.md.
// FAKE_GATEWAY_DELAY_MS delays every response, FAKE_GATEWAY_FAIL_RATE (0-1) returns 503 at random.

export async function POST(request: Request) {
  const delay = Number(process.env.FAKE_GATEWAY_DELAY_MS ?? 0);
  const failRate = Number(process.env.FAKE_GATEWAY_FAIL_RATE ?? 0);

  if (delay > 0) await new Promise((resolve) => setTimeout(resolve, delay));

  const message = await request.json().catch(() => null);
  if (typeof message?.to !== "string" || typeof message?.body !== "string") {
    return Response.json({ error: "Expected { to: string, body: string }" }, { status: 400 });
  }
  if (Math.random() < failRate) {
    return Response.json({ error: "Gateway unavailable" }, { status: 503 });
  }

  console.log(`[notification-gateway] to=${message.to} body=${JSON.stringify(message.body)}`);
  return new Response(null, { status: 202 });
}
