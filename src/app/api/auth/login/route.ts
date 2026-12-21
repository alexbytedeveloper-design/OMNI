import { NextResponse } from "next/server";
import {
  CLIENT_COOKIE,
  CLIENT_TTL_SECONDS,
  authenticateClient,
  checkRateLimit,
  createSessionToken,
  getClientIp,
  isSameOriginRequest,
  resetRateLimit,
  sessionCookieOptions,
} from "../../../../lib/auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limitKey = `client-login:${ip}`;
  const limit = checkRateLimit(limitKey, 10, 5 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const email = typeof body?.email === "string" ? body.email : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email.trim() || !password) {
    return NextResponse.json({ ok: false, error: "required" }, { status: 400 });
  }

  const user = await authenticateClient(email, password);
  if (!user) {
    return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401 });
  }

  const token = await createSessionToken(user, CLIENT_TTL_SECONDS);
  if (!token) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  resetRateLimit(limitKey);
  const response = NextResponse.json({
    ok: true,
    user: { name: user.name, org: user.org || "", email: user.email },
  });
  response.cookies.set(CLIENT_COOKIE, token, sessionCookieOptions(request, CLIENT_TTL_SECONDS));
  return response;
}
