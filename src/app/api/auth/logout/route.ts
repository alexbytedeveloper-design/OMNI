import { NextResponse } from "next/server";
import { CLIENT_COOKIE, isSameOriginRequest, sessionCookieOptions } from "../../../../lib/auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(CLIENT_COOKIE, "", sessionCookieOptions(request, 0));
  return response;
}
