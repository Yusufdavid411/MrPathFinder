"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getApps, initializeApp } from "firebase/app";
import { EmailAuthProvider, getAuth, onAuthStateChanged, reauthenticateWithCredential, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updatePassword } from "firebase/auth";
import { AdminControls } from "@/components/AdminControls";

const app = getApps()[0] ?? initializeApp({
  projectId: "mrpathfinder-programs-2026",
  appId: "1:614780319004:web:8c9ed6b8f8a058326f36d9",
  apiKey: "AIzaSyBQoWRDLcV2vDnNftNvl2qnAH-wrdVOvW8",
  authDomain: "mrpathfinder-programs-2026.firebaseapp.com"
});
const auth = getAuth(app);
type Contact = { id: string; name?: string; email?: string; whatsapp?: string; course?: string; registeredAt?: string; programIds?: string[] };
type Overview = { contacts: Contact[]; registrations: Contact[]; analytics: { totals: Record<string, { label: string; visitors: number; views: number }> } };

export function AdminDashboard() {
  const [email, setEmail] = useState("");
  const [loginEmail, setLoginEmail] = useState("yusufdavid411@gmail.com");
  const [password, setPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  const [programId, setProgramId] = useState("before-you-graduate-2026");
  const [programs, setPrograms] = useState<Array<{ id: string; title: string }>>([]);
  const [reviews, setReviews] = useState<Array<{ id: string; name: string; message: string; createdAt: string }>>([]);
  const [reviewError, setReviewError] = useState("");
  const [reviewCursor, setReviewCursor] = useState<string | null>(null);
  useEffect(() => onAuthStateChanged(auth, async (user) => {
    setEmail(user?.email ?? ""); setData(null); setError("");
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };
      const [response, programResponse, reviewResponse] = await Promise.all([
        fetch(`/api/admin/overview?programId=${encodeURIComponent(programId)}`, { headers, cache: "no-store" }),
        fetch("/api/admin/programs", { headers, cache: "no-store" }),
        fetch(`/api/admin/reviews?programId=${encodeURIComponent(programId)}`, { headers, cache: "no-store" })
      ]);
      if (!response.ok) throw new Error("Your account is not authorized, or the dashboard is not configured yet.");
      setData(await response.json());
      if (programResponse.ok) setPrograms((await programResponse.json()).programs);
      if (reviewResponse.ok) { const page = await reviewResponse.json(); setReviews(page.reviews); setReviewCursor(page.nextCursor); setReviewError(""); }
      else { setReviews([]); setReviewError("Reviews could not be loaded."); }
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to load the dashboard."); }
  }), [programId]);
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try { await signInWithEmailAndPassword(auth, loginEmail.trim(), password); setPassword(""); }
    catch { setError("Unable to sign in. Check your email and password and try again."); }
  }
  async function resetPassword() {
    setError(""); setNotice("");
    try { await sendPasswordResetEmail(auth, loginEmail.trim()); setNotice("If an account exists for this email, a password reset message will be sent."); }
    catch { setError("Unable to send the reset message. Please try again."); }
  }
  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setNotice("");
    try {
      const user = auth.currentUser;
      if (!user?.email) throw new Error("Not signed in");
      await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, currentPassword));
      await updatePassword(user, newPassword);
      setCurrentPassword(""); setNewPassword(""); setNotice("Password changed successfully.");
    } catch { setError("Unable to change password. Check your current password and use at least 12 characters for the new one."); }
  }
  async function loadMoreReviews() {
    if (!reviewCursor) return;
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(`/api/admin/reviews?programId=${encodeURIComponent(programId)}&after=${encodeURIComponent(reviewCursor)}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
      if (!response.ok) throw new Error("More reviews could not be loaded.");
      const page = await response.json();
      setReviews((current) => [...current, ...page.reviews]); setReviewCursor(page.nextCursor); setReviewError("");
    } catch { setReviewError("More reviews could not be loaded."); }
  }
  return <main className="min-h-screen bg-[#f6f8f7] px-5 pb-20 pt-32 text-slate-900"><div className="mx-auto max-w-7xl">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-300 pb-6"><div><p className="text-sm font-semibold text-teal-800">MrPathFinder / Administration</p><h1 className="mt-2 text-3xl font-bold">Programme dashboard</h1></div>{email && <button onClick={() => signOut(auth)} className="rounded border border-slate-400 px-4 py-2 text-sm font-semibold">Sign out</button>}</div>
    {!email && <section className="max-w-md py-12"><h2 className="text-xl font-bold">Admin sign in</h2><form onSubmit={login} className="mt-6 grid gap-4"><label className="text-sm font-semibold">Email<input type="email" required autoComplete="username" value={loginEmail} onChange={(event) => setLoginEmail(event.target.value)} className="mt-2 block w-full rounded border border-slate-300 bg-white px-4 py-3" /></label><label className="text-sm font-semibold">Password<input type="password" required autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 block w-full rounded border border-slate-300 bg-white px-4 py-3" /></label><button type="submit" className="justify-self-start rounded bg-slate-900 px-5 py-3 font-semibold text-white">Sign in</button><button type="button" onClick={resetPassword} className="justify-self-start text-sm font-semibold text-teal-800 underline">Forgot password?</button></form></section>}
    {error && <p role="alert" className="mt-8 rounded border border-red-300 bg-red-50 p-4 text-red-800">{error}</p>}
    {notice && <p role="status" className="mt-8 rounded border border-teal-300 bg-teal-50 p-4 text-teal-900">{notice}</p>}
    {data && <><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Object.values(data.analytics.totals).map((item) => <div key={item.label} className="rounded border border-slate-300 bg-white p-5"><p className="text-sm text-slate-600">{item.label}</p><p className="mt-2 text-3xl font-bold">{item.visitors}</p><p className="mt-1 text-sm text-slate-600">visitors / {item.views} views</p></div>)}</div>
      <section className="mt-10"><h2 className="text-2xl font-bold">Programme registrations</h2><label className="mt-3 block text-sm font-semibold">Select programme<select value={programId} onChange={(event) => setProgramId(event.target.value)} className="mt-2 block rounded border border-slate-300 bg-white px-3 py-2">{programs.map((program) => <option key={program.id} value={program.id}>{program.title}</option>)}</select></label><p className="mt-2 text-slate-600">{data.registrations.length} registrations shown</p><ContactList contacts={data.registrations} /></section>
      <section className="mt-10"><h2 className="text-2xl font-bold">Reviews for selected programme</h2><div className="mt-4 divide-y divide-slate-200 rounded border border-slate-300 bg-white">{reviews.length === 0 && !reviewError ? <p className="p-4 text-slate-600">No reviews yet.</p> : reviews.map((review) => <article key={review.id} className="p-4"><p className="whitespace-pre-wrap text-slate-700">{review.message}</p><p className="mt-2 text-sm font-semibold">{review.name}</p></article>)}{reviewError && <p className="p-4 text-red-800">{reviewError}</p>}</div>{reviewCursor && <button type="button" onClick={loadMoreReviews} className="mt-3 rounded border border-slate-400 px-4 py-2 text-sm font-semibold">See more reviews</button>}</section>
      <section className="mt-10"><h2 className="text-2xl font-bold">All contacts</h2><p className="mt-2 text-slate-600">{data.contacts.length} contacts shown</p><ContactList contacts={data.contacts} /></section><AdminControls /><section className="mt-12 max-w-md border-t border-slate-300 pt-8"><h2 className="text-xl font-bold">Change password</h2><form onSubmit={changePassword} className="mt-4 grid gap-4"><label className="text-sm font-semibold">Current password<input type="password" autoComplete="current-password" required value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} className="mt-2 block w-full rounded border border-slate-300 bg-white px-4 py-3" /></label><label className="text-sm font-semibold">New password<input type="password" autoComplete="new-password" required minLength={12} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="mt-2 block w-full rounded border border-slate-300 bg-white px-4 py-3" /></label><button className="justify-self-start rounded bg-slate-900 px-5 py-3 font-semibold text-white">Update password</button></form></section></>}
  </div></main>;
}

function ContactList({ contacts }: { contacts: Contact[] }) {
  return <div className="mt-4 overflow-x-auto rounded border border-slate-300 bg-white"><table className="w-full min-w-[720px] text-left text-sm"><thead className="border-b border-slate-300 bg-slate-50"><tr>{["Name", "Email", "WhatsApp", "Course", "Programmes registered"].map((h) => <th key={h} className="p-4 font-semibold">{h}</th>)}</tr></thead><tbody>{contacts.length === 0 ? <tr><td colSpan={5} className="p-4 text-slate-600">No registrations yet.</td></tr> : contacts.map((person) => { const phone = (person.whatsapp ?? "").replace(/\D/g, ""); const normalized = phone.startsWith("0") ? `234${phone.slice(1)}` : phone; return <tr key={person.id} className="border-b border-slate-200"><td className="p-4">{person.name}</td><td className="p-4">{person.email}</td><td className="p-4">{normalized.length >= 10 ? <a className="text-teal-800 underline" href={`https://wa.me/${normalized}`} target="_blank" rel="noopener noreferrer">{person.whatsapp}</a> : person.whatsapp}</td><td className="p-4">{person.course ?? "-"}</td><td className="p-4">{person.programIds?.length ? `${person.programIds.length}: ${person.programIds.join(", ")}` : "-"}</td></tr>; })}</tbody></table></div>;
}
