import { NextResponse } from "next/server";
import { checkRateLimit, emailExists, getAuthSecret, getClientIp, isSameOriginRequest, registerClientUser } from "../../../../lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }
  if (!getAuthSecret()) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`client-register:${ip}`, 5, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: { name?: unknown; org?: unknown; email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const org = typeof body?.org === "string" ? body.org.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!name || !email || !password) {
    return NextResponse.json({ ok: false, error: "required" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }
  if (password.length < 8 || password.length > 200) {
    return NextResponse.json({ ok: false, error: "weak_password" }, { status: 400 });
  }
  if (name.length > 120 || org.length > 160) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  if (emailExists(email)) {
    return NextResponse.json({ ok: false, error: "exists" }, { status: 409 });
  }

  const created = await registerClientUser({ name, org, email, password });
  if (!created) {
    return NextResponse.json({ ok: false, error: "exists" }, { status: 409 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
