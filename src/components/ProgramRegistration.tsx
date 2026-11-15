"use client";

import { useEffect, useState, type FormEvent } from "react";

const channel = "https://whatsapp.com/channel/0029VbDI1HBE50UnFHixDY0v";
export function ProgramRegistration({ programId = "before-you-graduate-2026", channelUrl = channel }: { programId?: string; channelUrl?: string }) {
  const storageKey = `mpf:program:${programId}:email`;
  const [savedEmail, setSavedEmail] = useState("");
  const [showForm, setShowForm] = useState(true);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const email = localStorage.getItem(storageKey);
    if (email) { setSavedEmail(email); setShowForm(false); }
  }, [storageKey]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setStatus("");
    const form = event.currentTarget;
    const data: Record<string, FormDataEntryValue | string> = { ...Object.fromEntries(new FormData(form)), programId };
    try {
      const response = await fetch("/api/program-registration", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Please try again.");
      const email = String(data.email).trim().toLowerCase();
      localStorage.setItem(storageKey, email);
      setSavedEmail(email); setShowForm(false);
      setStatus(result.status === "already_registered" ? "This email is already registered." : result.emailSent ? "You're registered. Check your email for your confirmation." : "You're registered. Join the channel below for class updates.");
    } catch (error) { setStatus(error instanceof Error ? error.message : "Please try again."); }
    finally { setBusy(false); }
  }
  const input = "mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100";
  return <section id="register" className="bg-[#f2f5f3] px-6 py-20"><div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
    <div><p className="text-sm font-bold uppercase text-teal-800">Your next step</p><h2 className="mt-4 text-4xl font-bold text-slate-900">Join the conversation.</h2><p className="mt-5 max-w-md leading-8 text-slate-700">Register for the class, then join the WhatsApp channel for updates and access. Bring a notebook and come ready to learn.</p></div>
    <div className="rounded-md border border-slate-300 bg-white p-6 sm:p-8">
      {status && <p role="status" className="mb-5 text-sm font-semibold text-teal-800">{status}</p>}
      {!showForm ? <div><h3 className="text-xl font-bold">You&apos;re on your way.</h3><p className="mt-3 text-slate-700">Registration on this device: {savedEmail}</p><a href={channelUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-md bg-[#10213d] px-5 py-3 font-bold text-white">Join the WhatsApp channel</a><p className="mt-3 text-sm text-slate-600">WhatsApp membership is completed on WhatsApp.</p><button type="button" onClick={() => setShowForm(true)} className="mt-5 text-sm font-bold underline">Register another person or email</button></div> :
      <form onSubmit={submit} className="grid gap-4"><label className="text-sm font-semibold">Full name<input name="name" required maxLength={120} autoComplete="name" className={input} /></label><label className="text-sm font-semibold">Email<input name="email" type="email" required maxLength={254} autoComplete="email" className={input} /></label><label className="text-sm font-semibold">WhatsApp number<input name="whatsapp" type="tel" required maxLength={40} autoComplete="tel" className={input} /></label><label className="text-sm font-semibold">Course you study or studied<input name="course" required maxLength={200} className={input} /></label><label className="text-sm font-semibold">What do you hope to get from this programme?<textarea name="expectations" required maxLength={2000} rows={3} className={input} /></label><p className="text-sm leading-6 text-slate-600">Your details will be used to manage this programme and send related updates.</p><button disabled={busy} className="mt-2 rounded-md bg-[#10213d] px-5 py-3 font-bold text-white disabled:opacity-60">{busy ? "Registering..." : "Register for the class"}</button></form>}
    </div></div></section>;
}
