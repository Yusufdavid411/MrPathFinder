"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ScrollLink } from "@/components/ScrollLink";
import { navigation } from "@/data/site";
import { cx } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-300 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <ScrollLink targetId="home" className="group flex items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-slate-300 bg-ink text-sm font-black text-white shadow-glow">
            MP
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-wide text-ink">MrPathFinder</span>
            <span className="mt-1 text-[0.68rem] uppercase text-mist">David Yusuf</span>
          </span>
        </ScrollLink>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <ScrollLink
              key={item.targetId}
              targetId={item.targetId}
              className="text-sm font-medium text-mist transition hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
            >
              {item.label}
            </ScrollLink>
          ))}
        </div>

        <ScrollLink
          targetId="contact"
          className="hidden rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-aqua hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua lg:inline-flex"
        >
          Work With Me
        </ScrollLink>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 text-ink transition hover:border-aqua/60 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={cx(
          "fixed inset-x-0 top-20 z-40 border-b border-slate-300 bg-white/95 px-5 pb-6 pt-2 backdrop-blur-xl transition lg:hidden",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        )}
      >
        <div className="mx-auto grid max-w-7xl gap-2">
          {navigation.map((item) => (
            <ScrollLink
              key={item.targetId}
              targetId={item.targetId}
              onNavigate={() => setOpen(false)}
              className="rounded-md px-3 py-4 text-base font-semibold text-mist transition hover:bg-slate-50 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              {item.label}
            </ScrollLink>
          ))}
          <ScrollLink
            targetId="contact"
            onNavigate={() => setOpen(false)}
            className="mt-3 rounded-md bg-ink px-4 py-4 text-center text-sm font-bold text-white transition hover:bg-aqua hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
          >
            Work With Me
          </ScrollLink>
        </div>
      </div>
    </header>
  );
}
