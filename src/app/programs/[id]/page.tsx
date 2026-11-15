import { notFound } from "next/navigation";
import Link from "next/link";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { ProgramRegistration } from "@/components/ProgramRegistration";
import { ProgramReviews } from "@/components/ProgramReviews";
import { registrationIsOpen, type Program } from "@/data/programs";

export const dynamic = "force-dynamic";

export default async function ProgramPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) notFound();
  const program = await getAdminFirestore().collection("programs").doc(id).get();
  if (!program.exists) notFound();
  const data = program.data();
  if (!data || typeof data.title !== "string" || typeof data.description !== "string" || typeof data.channelUrl !== "string") notFound();
  const open = registrationIsOpen(data as Program);
  return <main className="bg-white pt-32 text-slate-900"><section className="mx-auto max-w-5xl px-6 pb-20"><p className="text-sm font-bold uppercase text-teal-800">MrPathFinder programme</p><h1 className="mt-5 text-5xl font-bold">{data.title}</h1><p className="mt-6 max-w-2xl whitespace-pre-wrap text-lg leading-8 text-slate-700">{data.description}</p>{!open && <p className="mt-6 font-semibold">Registration is currently closed.</p>}<Link href="/" className="mt-8 inline-block text-sm font-bold underline">Explore the website</Link></section>{open && <ProgramRegistration programId={id} channelUrl={data.channelUrl} />}<ProgramReviews programId={id} /></main>;
}
