import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/site";

type Project = (typeof projects)[number];

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-6 transition hover:-translate-y-1 hover:border-aqua/45 hover:bg-white/[0.055]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua/60 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold uppercase text-mist/70">
          {project.category}
        </span>
        <span className="rounded-md border border-aqua/20 bg-aqua/10 px-3 py-1 text-xs font-bold uppercase text-aqua">
          {project.tag}
        </span>
      </div>

      <h3 className="mt-7 text-2xl font-black text-white">{project.name}</h3>
      <p className="mt-4 text-sm leading-7 text-mist/70">{project.summary}</p>

      {featured ? <p className="mt-4 text-sm leading-7 text-mist/55">{project.details}</p> : null}

      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.slice(0, featured ? 7 : 5).map((tech) => (
          <span key={tech} className="rounded-md border border-white/10 px-3 py-1 text-xs text-mist/60">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase text-mist/45">{project.status}</p>
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-aqua focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
        >
          View Case Study
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
