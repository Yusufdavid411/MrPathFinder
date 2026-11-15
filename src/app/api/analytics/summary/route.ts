import { getAnalyticsSummary } from "@/lib/analytics";
import { verifyAdminRequest } from "@/lib/firebase-admin";

export async function GET(request: Request) {
  if (!(await verifyAdminRequest(request))) return Response.json({ ok: false }, { status: 401 });
  try {
    return Response.json(await getAnalyticsSummary());
  } catch (error) {
    console.error("Analytics summary failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
