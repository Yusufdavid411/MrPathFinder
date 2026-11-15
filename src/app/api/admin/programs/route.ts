import { getAdminFirestore, verifyAdminRequest } from "@/lib/firebase-admin";
import { initialProgram } from "@/data/programs";

export async function GET(request: Request) {
  if (!(await verifyAdminRequest(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const snapshot = await getAdminFirestore().collection("programs").limit(100).get();
    const programs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    if (!snapshot.docs.some((doc) => doc.id === initialProgram.id)) programs.push(initialProgram);
    return Response.json({ programs }, { headers: { "Cache-Control": "no-store" } });
  } catch { return Response.json({ error: "Unable to load programmes." }, { status: 503 }); }
}

export async function POST(request: Request) {
  if (!(await verifyAdminRequest(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
  const id = clean(body?.id, 80).toLowerCase();
  const title = clean(body?.title, 160);
  const description = clean(body?.description, 3000);
  const channelUrl = clean(body?.channelUrl, 500);
  const confirmationSubject = clean(body?.confirmationSubject, 200);
  const confirmationMessage = clean(body?.confirmationMessage, 10000);
  const flyerUrl = clean(body?.flyerUrl, 500);
  const registrationStart = clean(body?.registrationStart, 10);
  const registrationEnd = clean(body?.registrationEnd, 10);
  const validDate = (value: string) => !value || (/^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)));
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !title || !description || !confirmationSubject || !confirmationMessage || !/^https:\/\/(?:www\.)?whatsapp\.com\//i.test(channelUrl) || (flyerUrl && !/^(?:https:\/\/|\/images\/)/i.test(flyerUrl)) || !validDate(registrationStart) || !validDate(registrationEnd) || (!!registrationStart && !!registrationEnd && registrationStart > registrationEnd)) {
    return Response.json({ error: "Check the programme ID, details and WhatsApp link." }, { status: 400 });
  }
  try {
    const ref = getAdminFirestore().collection("programs").doc(id);
    const now = new Date().toISOString();
    await getAdminFirestore().runTransaction(async (transaction) => {
      const existing = await transaction.get(ref);
      const createdAt = existing.get("createdAt") ?? (id === initialProgram.id ? initialProgram.createdAt : now);
      transaction.set(ref, { title, description, channelUrl, confirmationSubject, confirmationMessage, flyerUrl, featured: body?.featured === true, registrationEnabled: body?.registrationEnabled === true, registrationStart, registrationEnd, createdAt, updatedAt: now }, { merge: true });
    });
    return Response.json({ ok: true });
  } catch { return Response.json({ error: "Unable to save programme." }, { status: 503 }); }
}
