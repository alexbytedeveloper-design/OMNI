import { NextResponse } from "next/server";
import { getClientSession } from "../../../../lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  const user = await getClientSession(request);
  if (!user) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers });
  }
  return NextResponse.json(
    { ok: true, user: { name: user.name, org: user.org || "", email: user.email } },
    { headers }
  );
}
