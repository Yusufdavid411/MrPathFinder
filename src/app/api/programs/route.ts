import { getAdminFirestore } from "@/lib/firebase-admin";
import { initialProgram } from "@/data/programs";

export async function GET() {
  if (process.env.NODE_ENV === "development" && !process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const { id, title, description, flyerUrl, featured, registrationEnabled, registrationStart, registrationEnd, createdAt, updatedAt } = initialProgram;
    return Response.json({ programs: [{ id, title, description, flyerUrl, featured, registrationEnabled, registrationStart, registrationEnd, createdAt, updatedAt }] }, { headers: { "Cache-Control": "no-store" } });
  }
  try {
    const snapshot = await getAdminFirestore().collection("programs").limit(100).get();
    const programs = snapshot.docs.map((doc) => ({ id: doc.id, title: doc.get("title"), description: doc.get("description"), flyerUrl: doc.get("flyerUrl") ?? "", featured: doc.get("featured") === true, registrationEnabled: doc.get("registrationEnabled") === true, registrationStart: doc.get("registrationStart") ?? "", registrationEnd: doc.get("registrationEnd") ?? "", createdAt: doc.get("createdAt") ?? "", updatedAt: doc.get("updatedAt") ?? "" })).filter((item) => typeof item.title === "string" && typeof item.description === "string");
    if (!programs.some((program) => program.id === initialProgram.id)) programs.push({ id: initialProgram.id, title: initialProgram.title, description: initialProgram.description, flyerUrl: initialProgram.flyerUrl, featured: initialProgram.featured, registrationEnabled: initialProgram.registrationEnabled, registrationStart: initialProgram.registrationStart, registrationEnd: initialProgram.registrationEnd, createdAt: initialProgram.createdAt, updatedAt: initialProgram.updatedAt });
    return Response.json({ programs }, { headers: { "Cache-Control": "no-store" } });
  } catch { return Response.json({ programs: [] }, { status: 503 }); }
}
