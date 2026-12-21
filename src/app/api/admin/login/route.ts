import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  ADMIN_TTL_SECONDS,
  authenticateAdmin,
  checkRateLimit,
  createSessionToken,
  getAdminConfig,
  getClientIp,
  isSameOriginRequest,
  resetRateLimit,
  sessionCookieOptions,
} from "../../../../lib/auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  if (!getAdminConfig()) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const ip = getClientIp(request);
  const limitKey = `admin-login:${ip}`;
  const limit = checkRateLimit(limitKey, 8, 5 * 60_000);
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

  const admin = await authenticateAdmin(email, password);
  if (!admin) {
    return NextResponse.json({ ok: false, error: "invalid_credentials" }, { status: 401 });
  }

  const token = await createSessionToken(admin, ADMIN_TTL_SECONDS);
  if (!token) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  resetRateLimit(limitKey);
  const response = NextResponse.json({ ok: true, admin: { email: admin.email, name: admin.name } });
  response.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions(request, ADMIN_TTL_SECONDS));
  return response;
}
