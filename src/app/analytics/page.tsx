import type { Metadata } from "next";
import { AlertCircle, BarChart3, CalendarDays, Eye, TrendingUp, Users } from "lucide-react";
import { getAnalyticsSummary } from "@/lib/analytics";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Analytics",
  robots: {
    index: false,
    follow: false
  }
};

function formatNumber(value: number) {
  return new Intl.NumberFormat("en").format(value);
}

export default async function AnalyticsPage() {
  redirect("/admin");
  const summary = await getAnalyticsSummary();
  const totals = [summary.totals.today, summary.totals.week, summary.totals.month, summary.totals.year];
  const maxDailyViews = Math.max(1, ...summary.daily.map((item) => item.views));
  const maxMonthlyViews = Math.max(1, ...summary.monthly.map((item) => item.views));

  return (
    <main className="min-h-screen bg-white pb-24 pt-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-aqua">Hidden dashboard</p>
            <h1 className="mt-4 text-4xl font-black text-ink sm:text-5xl">Visitor analytics</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-mist">
              Private route for tracking visits to MrPathFinder. This page is not linked from the public website navigation.
            </p>
          </div>
          <div className="rounded-lg border border-slate-300 bg-slate-50 p-5 text-sm leading-7 text-mist">
            <p className="font-bold text-ink">Direct URL</p>
            <p className="mt-1">mrpathfinder.online/analytics</p>
            <p className="mt-3 text-xs uppercase text-mist">Last refreshed: {new Date(summary.generatedAt).toLocaleString("en-NG")}</p>
          </div>
        </div>

        {!summary.configured ? (
          <div className="mt-10 rounded-xl border border-amber-300 bg-amber-50 p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <h2 className="text-xl font-black text-ink">Analytics storage is waiting to be connected.</h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-mist">
                  The dashboard is built, but live visitor counts need the Upstash Redis store to be accepted and connected in Vercel. Once connected, this same page will begin showing daily, weekly, monthly and yearly visitor numbers.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {totals.map((item) => (
            <article key={item.label} className="rounded-xl border border-slate-300 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-bold uppercase text-mist">{item.label}</p>
                <BarChart3 className="h-5 w-5 text-aqua" aria-hidden="true" />
              </div>
              <p className="mt-5 text-4xl font-black text-ink">{formatNumber(item.visitors)}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-mist">
                <Users className="h-4 w-4 text-aqua" aria-hidden="true" />
                unique visitors
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-ink">
                <Eye className="h-4 w-4 text-aqua" aria-hidden="true" />
                {formatNumber(item.views)} page views
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-xl border border-slate-300 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-aqua" aria-hidden="true" />
              <h2 className="text-xl font-black text-ink">Last 14 days</h2>
            </div>
            <div className="mt-6 grid gap-3">
              {(summary.daily.length ? summary.daily : [{ label: "--", views: 0, visitors: 0 }]).map((item) => (
                <div key={item.label} className="grid gap-2 sm:grid-cols-[4.5rem_1fr_7rem] sm:items-center">
                  <p className="text-xs font-bold uppercase text-mist">{item.label}</p>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-aqua"
                      style={{ width: `${Math.max(4, (item.views / maxDailyViews) * 100)}%` }}
                    />
                  </div>
                  <p className="text-sm font-bold text-ink sm:text-right">{formatNumber(item.views)} views</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-300 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-aqua" aria-hidden="true" />
              <h2 className="text-xl font-black text-ink">Top pages</h2>
            </div>
            <div className="mt-6 grid gap-3">
              {(summary.topPaths.length ? summary.topPaths : [{ path: "No page data yet", views: 0 }]).map((item) => (
                <div key={item.path} className="flex items-center justify-between gap-4 rounded-lg border border-slate-300 bg-slate-50 p-4">
                  <p className="truncate text-sm font-bold text-ink">{item.path}</p>
                  <p className="shrink-0 text-sm text-mist">{formatNumber(item.views)} views</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-8 rounded-xl border border-slate-300 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-aqua" aria-hidden="true" />
            <h2 className="text-xl font-black text-ink">Last 12 months</h2>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {(summary.monthly.length ? summary.monthly : [{ label: "--", views: 0, visitors: 0 }]).map((item) => (
              <div key={item.label} className="rounded-lg border border-slate-300 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase text-mist">{item.label}</p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-aqua"
                    style={{ width: `${Math.max(4, (item.views / maxMonthlyViews) * 100)}%` }}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                  <span className="font-bold text-ink">{formatNumber(item.visitors)} visitors</span>
                  <span className="text-mist">{formatNumber(item.views)} views</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
