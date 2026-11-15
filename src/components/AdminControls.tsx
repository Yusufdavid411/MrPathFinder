"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getAuth } from "firebase/auth";
import type { Program } from "@/data/programs";

const blank: Program = { id: "", title: "", description: "", channelUrl: "", confirmationSubject: "You're registered!", confirmationMessage: "Thank you for registering. Join our WhatsApp channel for updates and access.", flyerUrl: "", featured: true, registrationEnabled: true, registrationStart: "", registrationEnd: "", createdAt: "", updatedAt: "" };

export function AdminControls() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [program, setProgram] = useState<Program>(blank);
  const [audience, setAudience] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function authorizedFetch(path: string, init: RequestInit = {}) {
    const token = await getAuth().currentUser?.getIdToken();
    if (!token) throw new Error("Please sign in again.");
    const response = await fetch(path, { ...init, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? "Request failed.");
    return result;
  }
  async function loadPrograms() { const result = await authorizedFetch("/api/admin/programs"); setPrograms(result.programs); }
  useEffect(() => { loadPrograms().catch(() => setStatus("Unable to load programmes.")); }, []);
  async function save(event: FormEvent) {
    event.preventDefault(); setBusy(true); setStatus("");
    try { await authorizedFetch("/api/admin/programs", { method: "POST", body: JSON.stringify(program) }); await loadPrograms(); setStatus("Programme saved."); }
    catch (e) { setStatus(e instanceof Error ? e.message : "Unable to save."); }
    finally { setBusy(false); }
  }
  async function send(event: FormEvent) {
    event.preventDefault();
    if (!window.confirm(`Send this message to ${audience ? "the selected programme" : "all contacts"}?`)) return;
    setBusy(true); setStatus("");
    try { const result = await authorizedFetch("/api/admin/messages", { method: "POST", body: JSON.stringify({ programId: audience, subject, message }) }); setStatus(`Email accepted for ${result.count} recipients.`); }
    catch (e) { setStatus(e instanceof Error ? e.message : "Unable to send."); }
    finally { setBusy(false); }
  }
  const input = "mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2";
  return <div className="mt-12 grid gap-10 lg:grid-cols-2">
    {status && <p role="status" className="lg:col-span-2 rounded border border-slate-300 bg-white p-4">{status}</p>}
    <section><h2 className="text-2xl font-bold">Programmes</h2><p className="mt-2 text-sm text-slate-600">Create or edit programme details and the confirmation message.</p><select className={input} value={program.id} onChange={(e) => setProgram(programs.find((item) => item.id === e.target.value) ?? blank)}><option value="">New programme</option>{programs.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
      <form onSubmit={save} className="mt-4 grid gap-3 rounded border border-slate-300 bg-white p-5">{([ ["id", "Programme ID (letters, numbers, hyphens)"], ["title", "Title"], ["channelUrl", "WhatsApp channel URL"], ["confirmationSubject", "Confirmation email subject"] ] as const).map(([key, label]) => <label key={key} className="text-sm font-semibold">{label}<input required className={input} value={program[key] ?? ""} onChange={(e) => setProgram({ ...program, [key]: e.target.value })} /></label>)}<label className="text-sm font-semibold">Flyer URL<input className={input} value={program.flyerUrl ?? ""} onChange={(e) => setProgram({ ...program, flyerUrl: e.target.value })} /></label><div className="grid gap-3 sm:grid-cols-2">{([ ["registrationStart", "Registration opens"], ["registrationEnd", "Registration closes"] ] as const).map(([key, label]) => <label key={key} className="text-sm font-semibold">{label}<input type="date" className={input} value={program[key] ?? ""} onChange={(e) => setProgram({ ...program, [key]: e.target.value })} /></label>)}</div><p className="text-xs text-slate-600">Dates follow Nigeria time. Registration closes after the end date.</p><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={program.featured === true} onChange={(e) => setProgram({ ...program, featured: e.target.checked })} /> Show as a current programme</label><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={program.registrationEnabled === true} onChange={(e) => setProgram({ ...program, registrationEnabled: e.target.checked })} /> Allow registrations during these dates</label>{([ ["description", "Description"], ["confirmationMessage", "Confirmation email message"] ] as const).map(([key, label]) => <label key={key} className="text-sm font-semibold">{label}<textarea required rows={3} className={input} value={program[key] ?? ""} onChange={(e) => setProgram({ ...program, [key]: e.target.value })} /></label>)}<button disabled={busy} className="rounded bg-slate-900 px-4 py-3 font-semibold text-white disabled:opacity-50">Save programme</button></form></section>
    <section><h2 className="text-2xl font-bold">Send a message</h2><p className="mt-2 text-sm text-slate-600">Choose all contacts or registrations for one programme.</p><form onSubmit={send} className="mt-4 grid gap-4 rounded border border-slate-300 bg-white p-5"><label className="text-sm font-semibold">Recipients<select className={input} value={audience} onChange={(e) => setAudience(e.target.value)}><option value="">All contacts</option>{programs.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label><label className="text-sm font-semibold">Subject<input required className={input} value={subject} onChange={(e) => setSubject(e.target.value)} /></label><label className="text-sm font-semibold">Message<textarea required rows={8} className={input} value={message} onChange={(e) => setMessage(e.target.value)} /></label><button disabled={busy} className="rounded bg-slate-900 px-4 py-3 font-semibold text-white disabled:opacity-50">Send email</button></form></section>
  </div>;
}
