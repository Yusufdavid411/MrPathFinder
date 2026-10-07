import Link from "next/link";
import { navigation, socialLinks } from "@/data/site";
import { SocialIcon } from "@/lib/icons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
        <div>
          <p className="text-xl font-black text-white">MrPathFinder</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-mist/70">
            Building solutions. Exploring the future. Helping young people prepare for what is next.
          </p>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-mist/65 transition hover:text-white">
                {item.label}
              </Link>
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
                  className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-mist transition hover:border-aqua/50 hover:text-white"
                >
                  <SocialIcon icon={item.icon} />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-mist/45">
        Copyright {new Date().getFullYear()} David Yusuf / MrPathFinder. All rights reserved.
      </div>
    </footer>
  );
}
