import { ScrollLink } from "@/components/ScrollLink";
import { navigation, socialLinks } from "@/data/site";
import { SocialIcon } from "@/lib/icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-300 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
        <div>
          <p className="text-xl font-black text-ink">MrPathFinder</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-mist">
            Building solutions. Exploring the future. Helping young people prepare for what is next.
          </p>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <ScrollLink key={item.targetId} targetId={item.targetId} className="text-sm text-mist transition hover:text-ink">
                {item.label}
              </ScrollLink>
            ))}
          </div>
          {socialLinks.length > 0 ? (
            <div className="flex gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="grid h-10 w-10 place-items-center rounded-md border border-slate-300 text-mist transition hover:border-aqua/50 hover:text-ink"
                >
                  <SocialIcon icon={item.icon} />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="border-t border-slate-300 px-5 py-5 text-center text-xs text-mist">
        Copyright {new Date().getFullYear()} David Yusuf / MrPathFinder. All rights reserved.
      </div>
    </footer>
  );
}
