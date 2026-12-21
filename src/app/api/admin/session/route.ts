import { NextResponse } from "next/server";
import { getAdminSession } from "../../../../lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  const admin = await getAdminSession(request);
  if (!admin) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers });
  }
  return NextResponse.json({ ok: true, admin: { email: admin.email, name: admin.name } }, { headers });
}
