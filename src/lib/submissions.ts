import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createHash, randomUUID } from "node:crypto";
type Entry = { count: number; expires: number };
const rate = new Map<string, Entry>();
const received = new Map<string, { expires: number; result: object }>();
const inflight = new Set<string>();
export async function submit(
  request: NextRequest,
  schema: z.ZodType,
  kind: "appointment" | "contact",
) {
  const origin = request.headers.get("origin");
  const expected =
    process.env.NEXT_PUBLIC_SITE_URL ||
    `${request.nextUrl.protocol}//${request.headers.get("host") || request.nextUrl.host}`;
  if (origin && origin !== new URL(expected).origin)
    return NextResponse.json(
      { error: "This request origin is not allowed." },
      { status: 403 },
    );
  if (!request.headers.get("content-type")?.includes("application/json"))
    return NextResponse.json(
      { error: "JSON content is required." },
      { status: 415 },
    );
  if (Number(request.headers.get("content-length") || 0) > 16000)
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  const now = Date.now();
  for (const [key, value] of rate) if (value.expires < now) rate.delete(key);
  for (const [key, value] of received)
    if (value.expires < now) received.delete(key);
  // In production, trust forwarding headers only when your hosting proxy sanitizes them.
  const ip = createHash("sha256")
    .update(request.headers.get("x-forwarded-for")?.split(",")[0] || "local")
    .digest("hex");
  const bucket = rate.get(ip) || { count: 0, expires: now + 600000 };
  bucket.count++;
  rate.set(ip, bucket);
  if (bucket.count > 10)
    return NextResponse.json(
      { error: "Too many requests. Please try again in 10 minutes." },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 16000)
      return NextResponse.json(
        { error: "Request too large." },
        { status: 413 },
      );
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      {
        error: "Please check the form fields.",
        fields: parsed.error.flatten(),
      },
      { status: 400 },
    );
  const data = parsed.data as Record<string, unknown>;
  const key = createHash("sha256")
    .update(`${kind}:${data.requestId}:${JSON.stringify(data)}`)
    .digest("hex");
  const old = received.get(key);
  if (old) return NextResponse.json(old.result);
  if (inflight.has(key))
    return NextResponse.json(
      { error: "This request is already being processed." },
      { status: 409 },
    );
  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint)
    return NextResponse.json(
      {
        error:
          "Online enquiries are not connected yet. Nothing has been sent or booked. Please use verified clinic contact details when available.",
      },
      { status: 503 },
    );
  if (!endpoint.startsWith("https://"))
    return NextResponse.json(
      { error: "The enquiry service is not securely configured." },
      { status: 503 },
    );
  inflight.add(key);
  try {
    const reference = `SC-${randomUUID()}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": String(data.requestId),
        ...(process.env.ENQUIRY_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.ENQUIRY_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({ kind, reference, ...data, status: "Pending" }),
      signal: AbortSignal.timeout(12000),
      redirect: "error",
    });
    if (!response.ok) throw new Error("Delivery failed");
    const result = {
      message:
        "Your enquiry was delivered. This is not a confirmed appointment. The clinic must contact you to agree a visit.",
      reference,
    };
    received.set(key, { expires: now + 3600000, result });
    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        error:
          "Delivery could not be confirmed. Please try again using the same form. No appointment has been confirmed.",
      },
      { status: 502 },
    );
  } finally {
    inflight.delete(key);
  }
}
