import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ProgramRegistration } from "@/components/ProgramRegistration";
import { ProgramReviews } from "@/components/ProgramReviews";
import { initialProgram, registrationIsOpen, type Program } from "@/data/programs";
import { getAdminFirestore } from "@/lib/firebase-admin";

export const metadata: Metadata = {
  title: "Before You Graduate",
  description: "Join David Yusuf for Before You Graduate, a six-day online class about preparing for life beyond the classroom."
};

const channel = "https://whatsapp.com/channel/0029VbDI1HBE50UnFHixDY0v";

export const dynamic = "force-dynamic";

export default async function BeforeYouGraduate() {
  let program = initialProgram;
  try {
    const snapshot = await getAdminFirestore().collection("programs").doc(initialProgram.id).get();
    if (snapshot.exists) program = { ...initialProgram, ...snapshot.data() } as Program;
  } catch { program = { ...initialProgram, registrationEnabled: false }; }
  const registrationOpen = registrationIsOpen(program);
  return (
    <main className="bg-white pt-28 text-[#10213d]">
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="text-sm font-bold uppercase text-[#916900]">MrPathFinder presents / Edition 01</p>
          <h1 className="mt-5 text-5xl font-black leading-tight sm:text-6xl">Before You Graduate</h1>
          <p className="mt-6 max-w-xl text-xl leading-8 text-slate-700">Preparing for life beyond the classroom.</p>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-700">A six-day online class for students, recent graduates and anyone ready to think more intentionally about their future. Join David Yusuf for honest conversations about direction, useful skills and building a more independent life.</p>
          <div className="mt-8 border-y border-slate-300 py-5">
            <p className="font-bold">Monday 16 - Saturday 21 November 2026</p>
            <p className="mt-1 text-slate-700">8:00 PM daily, Nigeria time | Online</p>
          </div>
          {registrationOpen ? <><a href="#register" className="mt-8 inline-flex min-h-12 items-center rounded-md bg-[#10213d] px-6 py-3 font-bold text-white hover:bg-[#263f5c]">Register for the class &rarr;</a><p className="mt-3 text-sm text-slate-600">Then <a className="underline" href={program.channelUrl || channel} target="_blank" rel="noopener noreferrer">join the WhatsApp channel</a> for updates and access.</p></> : <p className="mt-8 font-semibold text-slate-700">Registration is currently closed.</p>}
          <a href="https://www.youtube.com/@mrpathfinder0" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-bold underline underline-offset-4">Visit MrPathFinder on YouTube</a>
        </div>
        <Image src="/images/before-you-graduate.jpg" alt="Before You Graduate class flyer with David Yusuf, the topics and schedule" width={1024} height={1280} priority className="h-auto w-full max-w-lg justify-self-center" />
      </section>
      {registrationOpen && <ProgramRegistration channelUrl={program.channelUrl} />}
      <ProgramReviews programId={initialProgram.id} />
      <section className="border-t border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold">What we&apos;ll explore</h2>
          <ul className="mt-8 grid gap-4 text-lg sm:grid-cols-2 lg:grid-cols-4">
            {["Direction and personal growth", "Skills and real opportunities", "Money and self-reliance", "Preparing for life after school"].map((topic) => <li key={topic} className="border-t-2 border-[#d7a422] pt-4">{topic}</li>)}
          </ul>
          <Link href="/" className="mt-12 inline-block font-bold underline underline-offset-4">Explore MrPathFinder</Link>
        </div>
      </section>
    </main>
  );
}
