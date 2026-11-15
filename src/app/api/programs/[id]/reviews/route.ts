import { getAdminFirestore } from "@/lib/firebase-admin";
import { registrationAllowed } from "@/lib/registration-rate-limit";
import { initialProgram } from "@/data/programs";

type Context = { params: Promise<{ id: string }> };
const validId = (id: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);

export async function GET(request: Request, context: Context) {
  const { id } = await context.params;
  const cursor = new URL(request.url).searchParams.get("after") ?? "";
  if (!validId(id) || (cursor && !/^[a-zA-Z0-9_-]{1,128}$/.test(cursor))) return Response.json({ error: "Invalid request." }, { status: 400 });
  try {
    const db = getAdminFirestore();
    const program = db.collection("programs").doc(id);
    if (id !== initialProgram.id && !(await program.get()).exists) return Response.json({ error: "Programme not found." }, { status: 404 });
    const collection = program.collection("reviews");
    let query = collection.orderBy("createdAt", "desc").orderBy("__name__", "desc").limit(6);
    if (cursor) {
      const after = await collection.doc(cursor).get();
      if (!after.exists) return Response.json({ error: "Review page no longer exists." }, { status: 400 });
      query = query.startAfter(after);
    }
    const snapshot = await query.get();
    const visible = snapshot.docs.slice(0, 5);
    return Response.json({ reviews: visible.map((doc) => ({ id: doc.id, name: doc.get("name"), message: doc.get("message"), createdAt: doc.get("createdAt") })), nextCursor: snapshot.size > 5 ? visible[visible.length - 1].id : null }, { headers: { "Cache-Control": "no-store" } });
  } catch { return Response.json({ error: "Reviews are temporarily unavailable." }, { status: 503 }); }
}

export async function POST(request: Request, context: Context) {
  const { id } = await context.params;
  if (!validId(id)) return Response.json({ error: "Invalid programme." }, { status: 400 });
  try {
    if (!(await registrationAllowed(request, "review"))) return Response.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
    const body = await request.json().catch(() => null);
    const anonymous = body?.anonymous === true;
    const name = anonymous ? "Anonymous" : typeof body?.name === "string" ? body.name.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    if (!name || name.length > 80 || !message || message.length > 1000) return Response.json({ error: "Enter a name or choose anonymous, and write a review up to 1,000 characters." }, { status: 400 });
    const program = getAdminFirestore().collection("programs").doc(id);
    if (id !== initialProgram.id && !(await program.get()).exists) return Response.json({ error: "Programme not found." }, { status: 404 });
    await program.collection("reviews").add({ name, anonymous, message, createdAt: new Date().toISOString() });
    return Response.json({ ok: true });
  } catch { return Response.json({ error: "Could not save your review. Please try again." }, { status: 503 }); }
}
