import { getAnalyticsSummary } from "@/lib/analytics";

export async function GET() {
  try {
    return Response.json(await getAnalyticsSummary());
  } catch (error) {
    console.error("Analytics summary failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
