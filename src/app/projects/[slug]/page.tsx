import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { projects, siteUrl } from "@/data/site";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  return {
    title: project.name,
    description: project.summary,
    alternates: {
      canonical: `${siteUrl}/projects/${project.slug}`
    },
    openGraph: {
      title: `${project.name} | MrPathFinder`,
      description: project.summary,
      url: `${siteUrl}/projects/${project.slug}`
    }
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-24 pt-32">
      <div className="noise" aria-hidden="true" />
      <article className="section-shell">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-bold text-mist/70 transition hover:text-aqua focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to projects
        </Link>

        <header className="mt-10 max-w-4xl">
          <div className="flex flex-wrap gap-3">
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold uppercase text-mist/70">
              {project.category}
            </span>
            <span className="rounded-md border border-aqua/20 bg-aqua/10 px-3 py-1 text-xs font-bold uppercase text-aqua">
              {project.tag}
            </span>
          </div>
          <h1 className="mt-6 text-5xl font-black text-white sm:text-6xl">{project.name}</h1>
          <p className="mt-6 text-xl leading-9 text-mist/75">{project.summary}</p>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.72fr_0.28fr]">
          <section className="rounded-lg border border-white/10 bg-white/[0.035] p-6 sm:p-8">
            <h2 className="text-2xl font-black text-white">Overview</h2>
            <p className="mt-5 text-base leading-8 text-mist/72">{project.details}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {["Problem", "Solution", "Current Status", "What I Am Learning"].map((section) => (
                <div key={section} className="rounded-md border border-white/10 bg-black/20 p-5">
                  <h3 className="font-bold text-white">{section}</h3>
                  <p className="mt-3 text-sm leading-7 text-mist/62">
                    This case study structure is ready for deeper notes, screenshots, implementation details and lessons as the project matures.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <aside className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
            <h2 className="text-lg font-black text-white">Project facts</h2>
            <p className="mt-4 text-sm leading-7 text-mist/65">
              <span className="font-bold text-white">Status:</span> {project.status}
            </p>
            <div className="mt-6 grid gap-2">
              {project.technologies.map((tech) => (
                <div key={tech} className="flex items-center gap-2 text-sm text-mist/70">
                  <CheckCircle2 className="h-4 w-4 text-aqua" aria-hidden="true" />
                  {tech}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
