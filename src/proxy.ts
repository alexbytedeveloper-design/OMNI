import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, sanitizeAdminNext, verifySessionToken } from "./lib/auth";

/**
 * Next.js 16 Proxy (formerly middleware).
 * Guards `/admin` with the signed admin session cookie and redirects authenticated
 * admins away from the login screen. Public routes are untouched.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname !== "/admin" && !pathname.startsWith("/admin/")) {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  const session = await verifySessionToken(token, "admin");
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    if (session) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    const loginUrl = new URL("/admin/login", request.url);
    const next = sanitizeAdminNext(`${pathname}${search}`);
    if (next !== "/admin") loginUrl.searchParams.set("next", next);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
