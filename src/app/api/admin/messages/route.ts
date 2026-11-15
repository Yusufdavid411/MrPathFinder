import { getAdminFirestore, verifyAdminRequest } from "@/lib/firebase-admin";

export async function POST(request: Request) {
  if (!(await verifyAdminRequest(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const subject = typeof body?.subject === "string" ? body.subject.trim().slice(0, 200) : "";
  const message = typeof body?.message === "string" ? body.message.trim().slice(0, 10000) : "";
  const programId = typeof body?.programId === "string" ? body.programId.trim() : "";
  if (!subject || !message || (programId && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(programId))) return Response.json({ error: "Enter a subject and message." }, { status: 400 });
  if (!process.env.RESEND_API_KEY) return Response.json({ error: "Email is not configured." }, { status: 503 });
  try {
    const db = getAdminFirestore();
    const query = programId ? db.collection("programs").doc(programId).collection("registrations") : db.collection("contacts");
    const snapshot = await query.limit(101).get();
    if (snapshot.size > 100) return Response.json({ error: "This group exceeds the current 100-recipient sending limit." }, { status: 400 });
    const emails = Array.from(new Set(snapshot.docs.map((doc) => doc.get("email")).filter((email): email is string => typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))));
    if (!emails.length) return Response.json({ error: "No recipients found." }, { status: 400 });
    const response = await fetch("https://api.resend.com/emails/batch", {
      method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(emails.map((email) => ({ from: "MrPathFinder <hello@mrpathfinder.online>", to: [email], reply_to: "yusufdavid411@gmail.com", subject, text: message })))
    });
    if (!response.ok) return Response.json({ error: "Email provider rejected the message; check provider logs before retrying." }, { status: 502 });
    return Response.json({ ok: true, count: emails.length });
  } catch { return Response.json({ error: "Unable to send messages." }, { status: 503 }); }
}
