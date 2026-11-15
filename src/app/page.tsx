import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MoveRight
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ProgramAnnouncement, ProgramsList } from "@/components/ProgramsList";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollLink } from "@/components/ScrollLink";
import { SectionHeading } from "@/components/SectionHeading";
import {
  drives,
  focusAreas,
  pillars,
  projects,
  resume,
  socialLinks,
  speakingPhotos,
  speakingTopics
} from "@/data/site";
import { SocialIcon } from "@/lib/icons";

const featuredProjects = projects.filter((project) =>
  ["spiritlifeekklesianetwork", "unique-college", "efata"].includes(project.slug)
);

const otherProjects = projects.filter((project) => !featuredProjects.includes(project));

export default function Home() {
  return (
    <main id="home">
      <div className="noise" aria-hidden="true" />

      <ProgramAnnouncement />

      <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-36 lg:min-h-screen lg:pb-28 lg:pt-40">
        <Image
          src="/images/hero-background.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_42%] opacity-[0.12]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.94)_52%,rgba(255,255,255,0.84)_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(45,212,191,0.12),transparent_24rem),radial-gradient(circle_at_84%_12%,rgba(56,189,248,0.12),transparent_26rem)]" aria-hidden="true" />
        <div className="absolute inset-x-0 top-20 h-px soft-line" aria-hidden="true" />
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr]">
          <div className="reveal">
            <p className="text-sm font-bold uppercase text-aqua">David Yusuf - MrPathFinder</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.96] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
              David Yusuf, MrPathFinder. <span className="gradient-text">Building solutions</span> for the future.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-mist sm:text-xl">
              I am a Nigerian software developer, builder, AI explorer and future-readiness educator working across web apps, mobile apps, education, opportunity and human potential.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ScrollLink
                targetId="projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-6 py-4 text-sm font-bold text-white transition hover:bg-aqua hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ScrollLink>
              <ScrollLink
                targetId="about"
                className="inline-flex h-12 items-center justify-center rounded-md border border-slate-300 px-6 py-4 text-sm font-bold text-ink transition hover:border-aqua/60 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
              >
                Know My Story
              </ScrollLink>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              {focusAreas.map((area) => (
                <div key={area.label} className="flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-mist shadow-sm">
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
                    className="grid h-11 w-11 place-items-center rounded-md border border-slate-300 text-mist transition hover:border-aqua/50 hover:text-ink"
                  >
                    <SocialIcon icon={item.icon} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="relative mx-auto w-full max-w-[33rem] reveal lg:max-w-none" style={{ animationDelay: "120ms" }}>
            <div className="image-frame rounded-xl p-px">
              <div className="hero-mask overflow-hidden rounded-xl bg-graphite">
                <Image
                  src="/images/david-hero.jpg"
                  alt="David Yusuf standing outdoors in warm light"
                  width={1440}
                  height={1800}
                  preload
                  className="clear-photo aspect-[4/5] w-full object-cover object-[50%_28%]"
                />
              </div>
            </div>
            <div className="absolute -bottom-7 left-5 right-5 rounded-lg border border-slate-300 bg-white/92 p-5 shadow-2xl backdrop-blur-xl sm:left-10 sm:right-10">
              <p className="text-xs font-bold uppercase text-aqua">I build. I explore. I guide.</p>
              <p className="mt-2 text-sm leading-6 text-mist">
                A personal brand at the intersection of software, AI, students and the future of work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProgramsList />
      <section className="py-20">
        <div className="section-shell">
          <div className="grid gap-10 border-y border-slate-300 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <SectionHeading eyebrow="More than one path" title="Technology is the foundation, not the whole story." />
            <p className="text-xl leading-9 text-mist">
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
              <article key={pillar.title} className="reveal rounded-lg border border-slate-300 bg-white p-6 shadow-sm" style={{ animationDelay: `${index * 90}ms` }}>
                <div className="grid h-12 w-12 place-items-center rounded-md border border-aqua/25 bg-aqua/10 text-aqua">
                  <pillar.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-7 text-2xl font-black uppercase text-ink">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-7 text-mist">{pillar.summary}</p>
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
                className="clear-photo aspect-[4/5] w-full rounded-xl object-cover object-[50%_28%]"
              />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="About David" title="I am interested in one question: what can we build today that makes tomorrow better?">
              <p>
                I am David Yusuf, a Nigerian software engineer and Mathematics student at Federal University Lokoja. I build digital products while studying artificial intelligence, emerging technology, education, entrepreneurship and the future of work.
              </p>
            </SectionHeading>
            <div className="mt-7 space-y-5 text-base leading-8 text-mist">
              <p>
                My story is still being written. I am not trying to pretend I have arrived. I am building in public, learning, creating real products and paying attention to what young people need before they leave school.
              </p>
              <p>
                I care about education beyond certificates. Students need to understand how the world is changing, what technology is making possible, how opportunities move, and what kind of person they are becoming before graduation arrives.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {drives.map((item) => (
                <div key={item.title} className="rounded-md border border-slate-300 bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-aqua" aria-hidden="true" />
                    <h3 className="font-bold text-ink">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-mist">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-24">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading eyebrow="Projects" title="Selected work I am building and growing.">
              <p>
                A focused view of the projects that currently matter most to my public work and learning path.
              </p>
            </SectionHeading>
            <p className="text-base leading-8 text-mist lg:pb-2">
              Each project reflects a real direction I am working on, from institutional systems and logistics products to ministry and student-focused technology.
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

      <section id="resume" className="py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div>
              <SectionHeading eyebrow="Resume" title="Software development resume.">
                <p>
                  A current software-focused profile covering my 2026 work experience, developer skills, education and product engineering projects.
                </p>
              </SectionHeading>
              <div className="mt-8 rounded-lg border border-slate-300 bg-white p-6 shadow-sm">
                <p className="text-sm font-bold uppercase text-aqua">David Yusuf</p>
                <h3 className="mt-3 text-3xl font-black text-ink">{resume.title}</h3>
                <p className="mt-4 text-sm leading-7 text-mist">{resume.summary}</p>
                <div className="mt-6 grid gap-2 text-sm text-mist">
                  <a href={`mailto:${resume.email}`} className="font-bold text-aqua transition hover:text-ink">
                    {resume.email}
                  </a>
                  <p>{resume.phone}</p>
                  <p>{resume.location}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {resume.downloads.map((download) => (
                  <a
                    key={download.href}
                    href={download.href}
                    download
                    className="group flex items-center justify-between gap-4 rounded-lg border border-slate-300 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-aqua/70 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
                  >
                    <span>
                      <span className="block text-sm font-black text-ink">Download {download.label}</span>
                      <span className="mt-1 block text-xs font-medium text-mist">{download.type}</span>
                    </span>
                    <Download className="h-5 w-5 shrink-0 text-aqua transition group-hover:text-ink" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-300 bg-white shadow-sm">
              <div className="border-b border-slate-300 p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-bold uppercase text-aqua">Latest developer resume</p>
                    <h3 className="mt-3 text-3xl font-black text-ink sm:text-4xl">{resume.name}</h3>
                    <p className="mt-2 text-lg font-bold text-mist">{resume.title}</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold uppercase text-mist">
                    <FileText className="h-4 w-4 text-aqua" aria-hidden="true" />
                    2026 - Present
                  </div>
                </div>
              </div>

              <div className="grid gap-8 p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-3">
                    <BriefcaseBusiness className="h-5 w-5 text-aqua" aria-hidden="true" />
                    <h4 className="text-lg font-black uppercase text-ink">Experience</h4>
                  </div>
                  <div className="mt-5 grid gap-5">
                    {resume.experience.map((item) => (
                      <article key={`${item.company}-${item.role}`} className="rounded-lg border border-slate-300 bg-slate-50 p-5">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h5 className="text-lg font-black text-ink">{item.role}</h5>
                            <p className="mt-1 text-sm font-bold text-aqua">{item.company}</p>
                          </div>
                          <p className="text-xs font-bold uppercase text-mist">{item.period}</p>
                        </div>
                        <p className="mt-4 text-sm leading-7 text-mist">{item.summary}</p>
                        <ul className="mt-4 grid gap-2">
                          {item.highlights.map((highlight) => (
                            <li key={highlight} className="flex gap-3 text-sm leading-6 text-mist">
                              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-aqua" aria-hidden="true" />
                    <h4 className="text-lg font-black uppercase text-ink">Skills</h4>
                  </div>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {resume.skills.map((group) => (
                      <div key={group.group} className="rounded-lg border border-slate-300 bg-white p-4">
                        <h5 className="font-black text-ink">{group.group}</h5>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {group.items.map((skill) => (
                            <span key={skill} className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-mist">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <h4 className="text-lg font-black uppercase text-ink">Education</h4>
                    <div className="mt-4 grid gap-3">
                      {resume.education.map((item) => (
                        <div key={item.program} className="rounded-lg border border-slate-300 bg-white p-4">
                          <p className="font-black text-ink">{item.program}</p>
                          <p className="mt-1 text-sm text-mist">{item.institution}</p>
                          <p className="mt-2 text-xs font-bold uppercase text-aqua">{item.period}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-black uppercase text-ink">Selected projects</h4>
                    <ul className="mt-4 grid gap-3">
                      {resume.featuredProjects.map((project) => (
                        <li key={project} className="flex gap-3 rounded-lg border border-slate-300 bg-white p-4 text-sm leading-6 text-mist">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                          <span>{project}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="speaking" className="relative isolate overflow-hidden py-24 text-white">
        <Image
          src="/images/speaking-background.jpg"
          alt=""
          fill
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_38%]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,23,42,0.94)_0%,rgba(15,23,42,0.82)_48%,rgba(15,23,42,0.66)_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(20,184,166,0.25),transparent_26rem),radial-gradient(circle_at_82%_82%,rgba(245,158,11,0.22),transparent_22rem)]" aria-hidden="true" />
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase text-teal-200">Speaking and teaching</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-black text-white sm:text-4xl lg:text-5xl">
                Before You Graduate is a conversation students need early.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-100 sm:text-lg">
                I enjoy conversations that leave students thinking differently about their future long after the event ends.
              </p>
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200">
                This is not another generic digital skills talk. It is about the changing world, AI, technology, career disruption, communication, opportunity, personal responsibility and what life after school may actually require.
              </p>
              <ScrollLink
                targetId="contact"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-6 py-4 text-sm font-bold text-ink transition hover:bg-aqua hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Invite Me to Speak
                <MoveRight className="h-4 w-4" aria-hidden="true" />
              </ScrollLink>
            </div>
            <div className="rounded-xl border border-white/20 bg-white/12 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              <h3 className="text-lg font-black uppercase text-white">Topics I speak on</h3>
              <div className="mt-5 grid gap-3">
                {speakingTopics.map((topic) => (
                  <div key={topic} className="flex items-start gap-3 rounded-md border border-white/18 bg-white/10 p-4">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal-200" aria-hidden="true" />
                    <p className="text-sm leading-6 text-slate-100">{topic}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {speakingPhotos.map((photo, index) => (
              <figure
                key={photo.src}
                className={index === 0 ? "overflow-hidden rounded-lg border border-white/18 bg-white/10 shadow-2xl md:col-span-2 lg:col-span-2" : "overflow-hidden rounded-lg border border-white/18 bg-white/10 shadow-2xl"}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={1920}
                  height={1080}
                  sizes={index === 0 ? "(max-width: 1024px) 100vw, 40vw" : "(max-width: 1024px) 50vw, 20vw"}
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs font-bold uppercase text-slate-100">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Contact" title="Have an idea worth building or a room worth speaking to?">
              <p>
                Reach out for software projects, websites, mobile apps, speaking invitations, workshops, student programs, partnerships or thoughtful technology conversations.
              </p>
            </SectionHeading>
            <div className="mt-8 grid gap-4">
              <div className="rounded-lg border border-slate-300 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-aqua" aria-hidden="true" />
                  <p className="font-bold text-ink">Current study</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-mist">
                  Mathematics student at Federal University Lokoja, building software and exploring technology alongside school.
                </p>
              </div>
              <div className="rounded-lg border border-slate-300 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-aqua" aria-hidden="true" />
                  <p className="font-bold text-ink">Email</p>
                </div>
                <a href="mailto:yusufdavid411@gmail.com" className="mt-3 inline-flex text-sm font-bold text-aqua transition hover:text-ink">
                  yusufdavid411@gmail.com
                </a>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
