import { createHash } from "node:crypto";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { initialProgram, registrationIsOpen, type Program } from "@/data/programs";
import { registrationAllowed } from "@/lib/registration-rate-limit";
import { FieldValue } from "firebase-admin/firestore";

const channel = "https://whatsapp.com/channel/0029VbDI1HBE50UnFHixDY0v";
const defaultProgramId = "before-you-graduate-2026";

export async function POST(request: Request) {
  try {
    if (!(await registrationAllowed(request))) return Response.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  } catch {
    return Response.json({ error: "Registration is temporarily unavailable. Please try again later." }, { status: 503 });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "Please check your details." }, { status: 400 });
  const clean = (value: unknown, length: number) => typeof value === "string" ? value.trim().slice(0, length) : "";
  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const whatsapp = clean(body.whatsapp, 40);
  const course = clean(body.course, 200);
  const expectations = clean(body.expectations, 2000);
  const programId = clean(body.programId, 80) || defaultProgramId;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(programId) || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !whatsapp || !course || !expectations) {
    return Response.json({ error: "Please complete all fields with a valid email address." }, { status: 400 });
  }
  const id = createHash("sha256").update(email).digest("hex");
  const registeredAt = new Date().toISOString();
  try {
    const db = getAdminFirestore();
    const registrationRef = db.collection("programs").doc(programId).collection("registrations").doc(id);
    const contactRef = db.collection("contacts").doc(id);
    const membershipRef = contactRef.collection("programs").doc(programId);
    const programRef = db.collection("programs").doc(programId);
    const result = await db.runTransaction(async (transaction) => {
      const [existing, program] = await Promise.all([transaction.get(registrationRef), transaction.get(programRef)]);
      if (!program.exists && programId !== defaultProgramId) return { created: false, missing: true, closed: false, program: null };
      const config = (program.data() ?? initialProgram) as Program;
      if (!registrationIsOpen(config)) return { created: false, missing: false, closed: true, program: null };
      if (existing.exists) return false;
      transaction.create(registrationRef, { name, email, whatsapp, course, expectations, registeredAt, programId });
      transaction.set(contactRef, { name, email, whatsapp, updatedAt: registeredAt, programIds: FieldValue.arrayUnion(programId) }, { merge: true });
      transaction.set(membershipRef, { programId, registeredAt });
      return { created: true, missing: false, closed: false, program: config };
    });
    if (!result) return Response.json({ status: "already_registered" });
    if (result.missing) return Response.json({ error: "Programme not found." }, { status: 404 });
    if (result.closed) return Response.json({ error: "Registration is currently closed for this programme." }, { status: 400 });

    let emailSent = false;
    if (process.env.RESEND_API_KEY) {
      try {
        const sent = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: "MrPathFinder <hello@mrpathfinder.online>",
            to: [email],
            reply_to: "yusufdavid411@gmail.com",
            subject: typeof result.program?.confirmationSubject === "string" ? result.program.confirmationSubject : "You're registered for Before You Graduate",
            text: `Hi ${name},\n\n${typeof result.program?.confirmationMessage === "string" ? result.program.confirmationMessage : "Thank you for registering for Before You Graduate! Join us from 16 to 21 November 2026 at 8:00 PM Nigeria time each day. Bring a notebook and come ready to learn."}\n\nJoin the WhatsApp channel for class access and updates: ${typeof result.program?.channelUrl === "string" ? result.program.channelUrl : channel}\n\nYou can also visit my YouTube channel: https://www.youtube.com/@mrpathfinder0\n\nSee you there,\nDavid Yusuf | MrPathFinder`
          })
        });
        emailSent = sent.ok;
      } catch { /* Registration remains saved if email delivery is unavailable. */ }
    }
    return Response.json({ status: "registered", emailSent });
  } catch {
    return Response.json({ error: "We could not save your registration. Please try again." }, { status: 503 });
  }
}
