import { randomUUID } from "crypto";
import { cookies, headers } from "next/headers";
import { trackVisit } from "@/lib/analytics";

const VISITOR_COOKIE = "mpf_vid";

function validVisitorId(value: string | undefined) {
  return value && /^[a-f0-9-]{20,}$/i.test(value) ? value : null;
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const headersList = await headers();
    const existingId = validVisitorId(cookieStore.get(VISITOR_COOKIE)?.value);
    const visitorId = existingId ?? randomUUID();
    const body = await request.json().catch(() => ({}));
    const path = typeof body.path === "string" ? body.path : "/";

    const result = await trackVisit({
      visitorId,
      path,
      userAgent: headersList.get("user-agent") ?? ""
    });

    if (!existingId) {
      cookieStore.set({
        name: VISITOR_COOKIE,
        value: visitorId,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 365
      });
    }

    return Response.json({ ok: true, ...result });
  } catch (error) {
    console.error("Analytics tracking failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
