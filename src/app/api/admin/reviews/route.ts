import { getAdminFirestore, verifyAdminRequest } from "@/lib/firebase-admin";

export async function GET(request: Request) {
  if (!(await verifyAdminRequest(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(request.url).searchParams.get("programId") ?? "";
  const after = new URL(request.url).searchParams.get("after") ?? "";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || (after && !/^[a-zA-Z0-9_-]{1,128}$/.test(after))) return Response.json({ error: "Invalid programme or page." }, { status: 400 });
  try {
    const collection = getAdminFirestore().collection("programs").doc(id).collection("reviews");
    let query = collection.orderBy("createdAt", "desc").orderBy("__name__", "desc").limit(51);
    if (after) {
      const cursor = await collection.doc(after).get();
      if (!cursor.exists) return Response.json({ error: "Review page no longer exists." }, { status: 400 });
      query = query.startAfter(cursor);
    }
    const snapshot = await query.get();
    const visible = snapshot.docs.slice(0, 50);
    return Response.json({ reviews: visible.map((doc) => ({ id: doc.id, name: doc.get("name"), message: doc.get("message"), createdAt: doc.get("createdAt") })), nextCursor: snapshot.size > 50 ? visible[visible.length - 1].id : null }, { headers: { "Cache-Control": "no-store" } });
  } catch { return Response.json({ error: "Unable to load reviews." }, { status: 503 }); }
}
