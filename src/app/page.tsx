import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Mail,
  MoveRight
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import {
  drives,
  focusAreas,
  insightThemes,
  journey,
  pillars,
  projects,
  socialLinks,
  speakingTopics,
  toolGroups
} from "@/data/site";
import { SocialIcon } from "@/lib/icons";

const featuredProjects = projects.filter((project) =>
  ["unique-college", "efata", "the-winning-team"].includes(project.slug)
);

const otherProjects = projects.filter((project) => !featuredProjects.includes(project));

export default function Home() {
  return (
    <main id="home">
      <div className="noise" aria-hidden="true" />

      <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-36 lg:min-h-screen lg:pb-28 lg:pt-40">
        <Image
          src="/images/hero-background.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_42%] opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,7,13,0.98)_0%,rgba(5,7,13,0.88)_48%,rgba(5,7,13,0.58)_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(45,212,191,0.26),transparent_24rem),radial-gradient(circle_at_84%_12%,rgba(139,92,246,0.22),transparent_26rem)]" aria-hidden="true" />
        <div className="absolute inset-x-0 top-20 h-px soft-line" aria-hidden="true" />
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr]">
          <div className="reveal">
            <p className="text-sm font-bold uppercase text-aqua">David Yusuf - MrPathFinder</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.96] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
              Building solutions. <span className="gradient-text">Exploring the future.</span> Helping people prepare for it.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-mist/76 sm:text-xl">
              I am a software engineer, builder, AI explorer and future-readiness educator working across technology, education, opportunity and human potential.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-6 py-4 text-sm font-bold text-ink transition hover:bg-aqua focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#about"
                className="inline-flex h-12 items-center justify-center rounded-md border border-white/15 px-6 py-4 text-sm font-bold text-white transition hover:border-aqua/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
              >
                Know My Story
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              {focusAreas.map((area) => (
                <div key={area.label} className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.035] px-3 py-3 text-sm text-mist/80">
                  <area.icon className="h-4 w-4 text-aqua" aria-hidden="true" />
                  {area.label}
                </div>
              ))}
            </div>

            {socialLinks.length > 0 ? (
              <div className="mt-8 flex gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="grid h-11 w-11 place-items-center rounded-md border border-white/10 text-mist transition hover:border-aqua/50 hover:text-white"
                  >
                    <SocialIcon icon={item.icon} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="relative mx-auto w-full max-w-[33rem] reveal lg:max-w-none" style={{ animationDelay: "120ms" }}>
            <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-aqua/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -right-6 bottom-6 h-48 w-48 rounded-full bg-violet/25 blur-3xl" aria-hidden="true" />
            <div className="image-frame rounded-xl p-px">
              <div className="hero-mask overflow-hidden rounded-xl bg-graphite">
                <Image
                  src="/images/david-hero.jpg"
                  alt="David Yusuf standing outdoors in warm light"
                  width={1440}
                  height={1800}
                  preload
                  className="aspect-[4/5] w-full object-cover object-[50%_28%]"
                />
              </div>
            </div>
            <div className="absolute -bottom-7 left-5 right-5 rounded-lg border border-white/12 bg-ink/88 p-5 shadow-2xl backdrop-blur-xl sm:left-10 sm:right-10">
              <p className="text-xs font-bold uppercase text-aqua">I build. I explore. I guide.</p>
              <p className="mt-2 text-sm leading-6 text-mist/70">
                A personal brand at the intersection of software, AI, students and the future of work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <div className="grid gap-10 border-y border-white/10 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <SectionHeading eyebrow="More than one path" title="Technology is the foundation, not the whole story." />
            <p className="text-xl leading-9 text-mist/78">
              MrPathFinder is about building useful software, studying where technology is taking the world, and helping students prepare before life forces them to. The goal is not to look finished. It is to keep learning in public, building seriously and guiding others with honesty.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="Brand pillars" title="Build. Explore. Guide." align="center">
            <p id="pillars-heading">
              The work moves across three connected worlds: practical products, future technology and student readiness.
            </p>
          </SectionHeading>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <article key={pillar.title} className="reveal rounded-lg border border-white/10 bg-white/[0.035] p-6" style={{ animationDelay: `${index * 90}ms` }}>
                <div className="grid h-12 w-12 place-items-center rounded-md border border-aqua/25 bg-aqua/10 text-aqua">
                  <pillar.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-7 text-2xl font-black uppercase text-white">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-7 text-mist/68">{pillar.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div className="relative">
            <div className="image-frame rounded-xl p-px">
              <Image
                src="/images/david-about.jpg"
                alt="David Yusuf smiling on campus"
                width={1440}
                height={1800}
                className="aspect-[4/5] w-full rounded-xl object-cover object-[50%_28%]"
              />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="About David" title="I am interested in one question: what can we build today that makes tomorrow better?">
              <p>
                I am David Yusuf, a Nigerian software engineer and Mathematics student at Federal University Lokoja. I build digital products while studying artificial intelligence, emerging technology, education, entrepreneurship and the future of work.
              </p>
            </SectionHeading>
            <div className="mt-7 space-y-5 text-base leading-8 text-mist/72">
              <p>
                My story is still being written. I am not trying to pretend I have arrived. I am building in public, learning, experimenting, creating real products and paying attention to what young people need before they leave school.
              </p>
              <p>
                I care about education beyond certificates. Students need to understand how the world is changing, what technology is making possible, how opportunities move, and what kind of person they are becoming before graduation arrives.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {drives.map((item) => (
                <div key={item.title} className="rounded-md border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-aqua" aria-hidden="true" />
                    <h3 className="font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-mist/62">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-24">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading eyebrow="Projects" title="Serious builds, experiments and the learning path behind them.">
              <p>
                The work is grouped by maturity so real products stay visible while experiments remain honest about what they are.
              </p>
            </SectionHeading>
            <p className="text-base leading-8 text-mist/65 lg:pb-2">
              These are not presented as inflated trophies. They are evidence of a builder learning through real constraints, practical problems and future-focused experiments.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {otherProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="speaking" className="py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="Speaking and teaching" title="Before You Graduate is a conversation students need early.">
              <p>
                I enjoy conversations that leave students thinking differently about their future long after the event ends.
              </p>
            </SectionHeading>
            <p className="mt-7 text-base leading-8 text-mist/70">
              This is not another generic digital skills talk. It is about the changing world, AI, technology, career disruption, communication, opportunity, personal responsibility and what life after school may actually require.
            </p>
            <Link
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-6 py-4 text-sm font-bold text-ink transition hover:bg-aqua focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
            >
              Invite Me to Speak
              <MoveRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-3">
            {speakingTopics.map((topic) => (
              <div key={topic} className="flex items-start gap-3 rounded-md border border-white/10 bg-white/[0.035] p-4">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-aqua" aria-hidden="true" />
                <p className="text-sm leading-6 text-mist/72">{topic}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="insights" className="py-24">
        <div className="section-shell">
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-aqua/[0.04] p-6 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <SectionHeading eyebrow="Insights" title="Ideas I am exploring.">
                <p>
                  Technology changes quickly. I use this space to think, learn and share what I am discovering about where the world may be heading.
                </p>
              </SectionHeading>
              <div className="grid gap-3 sm:grid-cols-2">
                {insightThemes.map((theme) => (
                  <div key={theme} className="flex items-center gap-3 rounded-md border border-white/10 bg-black/20 px-4 py-4">
                    <BookOpen className="h-5 w-5 text-aqua" aria-hidden="true" />
                    <span className="text-sm font-semibold text-mist/78">{theme}</span>
                  </div>
                ))}
              </div>
            </div>
            <Link href="/insights" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-aqua">
              Open insights index
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="journey" className="py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Journey" title="A path still being built." align="center">
            <p>
              The direction matters as much as the destination: learning, building, experimenting, sharing and growing into the brand.
            </p>
          </SectionHeading>
          <div className="mt-12 grid gap-4 md:grid-cols-7">
            {journey.map((step, index) => (
              <div key={step} className="relative rounded-lg border border-white/10 bg-white/[0.035] p-4">
                <span className="text-xs font-black text-aqua">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-4 text-sm font-bold uppercase leading-6 text-white">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Tools I build with" title="A practical stack for web, mobile, backend and experiments." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {toolGroups.map((group) => (
              <div key={group.title} className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
                <h3 className="text-lg font-black text-white">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span key={tool} className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-mist/68">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Contact" title="Have an idea worth building or a room worth speaking to?">
              <p>
                Reach out for software projects, websites, mobile apps, AI-related experiments, speaking invitations, workshops, student programs, partnerships or thoughtful technology conversations.
              </p>
            </SectionHeading>
            <div className="mt-8 grid gap-4">
              <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-aqua" aria-hidden="true" />
                  <p className="font-bold text-white">Contact channels</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-mist/65">
                  Social and email links can be added as soon as the final URLs are supplied. The site will only show real links, never guessed profiles.
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-aqua" aria-hidden="true" />
                  <p className="font-bold text-white">Current study</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-mist/65">
                  Mathematics student at Federal University Lokoja, building software and exploring technology alongside school.
                </p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
