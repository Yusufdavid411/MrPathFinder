import { projects } from "@/data/site";

type Project = (typeof projects)[number];

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className="group relative overflow-hidden rounded-lg border border-slate-300 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-aqua/70 hover:shadow-md">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-aqua via-signal to-ember opacity-80 transition group-hover:opacity-100" />
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-bold uppercase text-mist">
          {project.category}
        </span>
        <span className="rounded-md border border-aqua/20 bg-aqua/10 px-3 py-1 text-xs font-bold uppercase text-aqua">
          {project.tag}
        </span>
      </div>

      <h3 className="mt-7 text-2xl font-black text-ink">{project.name}</h3>
      <p className="mt-4 text-sm leading-7 text-mist">{project.summary}</p>

      {featured ? <p className="mt-4 text-sm leading-7 text-mist">{project.details}</p> : null}

      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.slice(0, featured ? 7 : 5).map((tech) => (
          <span key={tech} className="rounded-md border border-slate-300 px-3 py-1 text-xs font-medium text-mist">
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-8 text-xs font-bold uppercase text-mist">{project.status}</p>
    </article>
  );
}
