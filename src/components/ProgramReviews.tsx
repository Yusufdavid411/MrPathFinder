"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";

type Review = { id: string; name: string; message: string; createdAt: string };

export function ProgramReviews({ programId }: { programId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [anonymous, setAnonymous] = useState(false);
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const load = useCallback(async (after?: string) => {
    setLoading(true);
    try {
      const suffix = after ? `?after=${encodeURIComponent(after)}` : "";
      const response = await fetch(`/api/programs/${encodeURIComponent(programId)}/reviews${suffix}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load reviews.");
      setReviews((current) => after ? [...current, ...data.reviews] : data.reviews);
      setCursor(data.nextCursor);
      setLoaded(true);
    } catch (error) { setStatus(error instanceof Error ? error.message : "Unable to load reviews."); }
    finally { setLoading(false); }
  }, [programId]);
  useEffect(() => { void load(); }, [load]);
  async function submit(event: FormEvent) {
    event.preventDefault(); setLoading(true); setStatus("");
    try {
      const response = await fetch(`/api/programs/${encodeURIComponent(programId)}/reviews`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, message, anonymous }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save your review.");
      setName(""); setMessage(""); setAnonymous(false);
      await load(); setStatus("Thank you for sharing your review.");
    } catch (error) { setStatus(error instanceof Error ? error.message : "Unable to save your review."); }
    finally { setLoading(false); }
  }
  const input = "mt-2 w-full rounded border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:outline-2 focus:outline-teal-700";
  return <section className="border-t border-slate-200 bg-white px-6 py-20"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2"><div><p className="text-sm font-bold uppercase text-teal-800">Your voice</p><h2 className="mt-3 text-3xl font-bold text-slate-900">Programme reviews</h2><p className="mt-3 leading-7 text-slate-700">Share your thoughts, whether you&apos;re joining for the first time or reflecting on the programme.</p><form onSubmit={submit} className="mt-7 grid gap-4"><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} /> Post anonymously</label>{!anonymous && <label className="text-sm font-semibold">Name<input className={input} required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} /></label>}<label className="text-sm font-semibold">Your review<textarea className={input} required maxLength={1000} rows={4} value={message} onChange={(event) => setMessage(event.target.value)} /></label><button disabled={loading} className="justify-self-start rounded bg-slate-900 px-5 py-3 font-semibold text-white disabled:opacity-50">Post review</button></form>{status && <p role="status" className="mt-4 text-sm text-slate-700">{status}</p>}</div><div><h3 className="text-lg font-bold">Latest reviews</h3>{reviews.length === 0 && loaded && !loading && <p className="mt-5 text-slate-600">No reviews yet.</p>}<div className="mt-4 divide-y divide-slate-200">{reviews.map((review) => <article key={review.id} className="py-5"><p className="whitespace-pre-wrap leading-7 text-slate-700">{review.message}</p><p className="mt-3 text-sm font-semibold text-slate-900">{review.name} <span className="font-normal text-slate-500"> · {new Date(review.createdAt).toLocaleDateString("en-NG", { timeZone: "Africa/Lagos", day: "numeric", month: "short", year: "numeric" })}</span></p></article>)}</div>{cursor && <button type="button" disabled={loading} onClick={() => void load(cursor)} className="mt-4 rounded border border-slate-400 px-4 py-2 text-sm font-semibold disabled:opacity-50">{loading ? "Loading..." : "See more reviews"}</button>}</div></div></section>;
}
