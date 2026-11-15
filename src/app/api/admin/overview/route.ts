import { getAdminFirestore, verifyAdminRequest } from "@/lib/firebase-admin";
import { getAnalyticsSummary } from "@/lib/analytics";

export async function GET(request: Request) {
  if (!(await verifyAdminRequest(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const db = getAdminFirestore();
    const programId = new URL(request.url).searchParams.get("programId") ?? "before-you-graduate-2026";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(programId)) return Response.json({ error: "Invalid programme." }, { status: 400 });
    const [contacts, registrations, analytics] = await Promise.all([
      db.collection("contacts").limit(500).get(),
      db.collection("programs").doc(programId).collection("registrations").limit(500).get(),
      getAnalyticsSummary()
    ]);
    return Response.json({
      contacts: contacts.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
      registrations: registrations.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
      analytics
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Dashboard data is temporarily unavailable." }, { status: 503 });
  }
}
