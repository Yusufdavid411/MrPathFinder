import "server-only";
import { cert, getApps, initializeApp, type ServiceAccount } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";

export function getAdminFirestore() {
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!json) throw new Error("Firebase server credentials are not configured");
  const account = JSON.parse(json) as ServiceAccount;
  const app = getApps()[0] ?? initializeApp({ credential: cert(account) });
  return getFirestore(app);
}

export async function verifyAdminRequest(request: Request) {
  const header = request.headers.get("authorization") ?? "";
  if (!header.startsWith("Bearer ")) return false;
  try {
    getAdminFirestore();
    const decoded = await getAuth().verifyIdToken(header.slice(7), true);
    return decoded.email_verified === true && decoded.email?.toLowerCase() === "yusufdavid411@gmail.com" && decoded.firebase.sign_in_provider === "password";
  } catch {
    return false;
  }
}
