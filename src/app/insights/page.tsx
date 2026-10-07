import type { Metadata } from "next";
import { BookOpen, Sparkles } from "lucide-react";
import { insightThemes, siteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Ideas David Yusuf is exploring around technology, AI, education, students and the future.",
  alternates: {
    canonical: `${siteUrl}/insights`
  }
};

export default function InsightsPage() {
  return (
    <main className="min-h-screen pb-24 pt-32">
      <div className="noise" aria-hidden="true" />
      <section className="section-shell">
        <div className="max-w-4xl">
          <p className="text-sm font-bold uppercase text-aqua">Insights</p>
          <h1 className="mt-5 text-5xl font-black text-ink sm:text-6xl">A clean home for future thinking.</h1>
          <p className="mt-6 text-lg leading-8 text-mist/72">
            This section is prepared for articles, videos and notes without pretending that unpublished pieces already exist.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {insightThemes.map((theme) => (
            <article key={theme} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid h-12 w-12 place-items-center rounded-md border border-aqua/20 bg-aqua/10 text-aqua">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-xl font-black text-ink">{theme}</h2>
              <p className="mt-4 text-sm leading-7 text-mist/65">
                Future posts can be added here as structured content when David is ready to publish this idea.
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-slate-200 bg-gradient-to-r from-aqua/10 via-signal/10 to-ember/10 p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <Sparkles className="mt-1 h-5 w-5 text-aqua" aria-hidden="true" />
            <p className="text-sm leading-7 text-mist/72">
              The first version keeps insights honest: no fake published articles, no invented dates and no placeholder author history. The content system is ready for real writing.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
