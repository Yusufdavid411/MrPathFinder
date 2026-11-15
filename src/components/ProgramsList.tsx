"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { registrationIsOpen, type Program } from "@/data/programs";

function usePrograms() {
  const [programs, setPrograms] = useState<Program[]>([]);
  useEffect(() => { fetch("/api/programs").then((response) => response.ok ? response.json() : { programs: [] }).then((data) => setPrograms(data.programs)).catch(() => undefined); }, []);
  return programs.slice().sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
}
function href(program: Program) { return program.id === "before-you-graduate-2026" ? "/before-you-graduate" : `/programs/${program.id}`; }

export function ProgramAnnouncement() {
  const program = usePrograms().find((item) => item.featured && registrationIsOpen(item));
  if (!program) return <div className="h-20" />;
  return <aside className="bg-[#10213d] px-5 pt-24 pb-5 text-white sm:pt-28"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4"><p className="text-sm leading-6"><strong>{program.title}</strong> <span className="text-slate-200"> | {program.description.slice(0, 110)}</span></p><a href={href(program)} className="font-bold text-[#f4c451] underline underline-offset-4">Explore the programme &rarr;</a></div></aside>;
}

export function ProgramsList() {
  const programs = usePrograms();
  const featured = programs.find((item) => item.featured && registrationIsOpen(item));
  const previous = programs.filter((item) => item.id !== featured?.id);
  if (!programs.length) return null;
  return <section className="section-shell py-16">{featured && <div className="grid gap-8 border-y border-slate-300 py-10 md:grid-cols-[220px_1fr] md:items-center">{featured.flyerUrl && <Image src={featured.flyerUrl} alt={`${featured.title} programme flyer`} width={440} height={550} unoptimized className="h-auto w-full max-w-[220px]" />}<div><p className="text-sm font-bold uppercase text-teal-800">Upcoming programme</p><h2 className="mt-3 text-3xl font-bold text-slate-900">{featured.title}</h2><p className="mt-4 max-w-2xl whitespace-pre-wrap leading-8 text-slate-700">{featured.description}</p><a href={href(featured)} className="mt-6 inline-block rounded bg-slate-900 px-5 py-3 font-bold text-white">Explore the programme</a></div></div>}{previous.length > 0 && <div className="mt-12"><h2 className="text-2xl font-bold">More programmes</h2><div className="mt-6 grid gap-6 md:grid-cols-2">{previous.map((program) => <article key={program.id} className="border-t border-slate-300 py-5"><h3 className="text-xl font-bold">{program.title}</h3><p className="mt-2 text-sm text-slate-600">{registrationIsOpen(program) ? "Registration open" : "Registration closed"}</p><a href={href(program)} className="mt-4 inline-block font-semibold text-teal-800 underline">View programme</a></article>)}</div></div>}</section>;
}
