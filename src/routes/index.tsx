import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  about,
  certifications,
  experience,
  profile,
  projects,
  skills,
  type Text,
} from "@/content/portfolio";
import { cn } from "@/lib/utils";

const title = "Vedant Dandge — Full Stack Developer";
const description =
  "Portfolio of Vedant Dandge, an Electronics & Telecommunication Engineering student in Pune building with Python, web technologies and AI.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Renders text; anything not found in the résumé is visibly marked as a placeholder. */
function T({ value }: { value: Text }) {
  if (!value.placeholder) return <>{value.text}</>;
  return (
    <span
      data-placeholder
      title="Placeholder — replace with your own details"
      className="rounded-md border border-dashed border-placeholder-border bg-placeholder px-1.5 py-0.5 text-[0.92em] text-placeholder-foreground"
    >
      {value.text}
    </span>
  );
}

function SectionHeading({ index, title, lead }: { index: string; title: string; lead?: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">{index}</p>
      <h2 className="mt-3 font-display text-4xl tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {lead ? <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{lead}</p> : null}
    </Reveal>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-border bg-background/85 backdrop-blur-md"
          : "border-transparent bg-background",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10"
      >
        <a href="#top" className="font-display text-xl tracking-tight text-foreground">
          Vedant Dandge
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-10 items-center justify-center rounded-full text-foreground hover:bg-accent md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open ? (
        <ul className="border-t border-border px-6 py-3 md:hidden">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-medium text-foreground"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-hero-glow blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 md:px-10 md:pt-32 md:pb-36">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" />
            {profile.location}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-8 font-display text-6xl leading-[1.02] tracking-tight text-foreground sm:text-7xl md:text-8xl">
            {profile.name}
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-3xl text-lg font-medium text-primary md:text-xl">
            {profile.headline}
          </p>
        </Reveal>
        <Reveal delay={300}>
          <p className="mt-5 max-w-2xl font-display text-2xl text-muted-foreground italic md:text-3xl">
            {profile.tagline}
          </p>
        </Reveal>
        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="inline-flex h-12 items-center rounded-full border border-border bg-card px-7 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              View projects
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading index="01" title="About" />
        <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
          <Reveal className="space-y-6 text-lg leading-relaxed text-foreground/85">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="flex flex-wrap gap-2 pt-2">
              {about.strengths.map((strength) => (
                <li
                  key={strength}
                  className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground"
                >
                  {strength}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <dl className="divide-y divide-border rounded-2xl border border-border bg-card px-6 shadow-soft">
              {about.facts.map((fact) => (
                <div key={fact.label} className="py-5">
                  <dt className="text-xs font-semibold tracking-[0.15em] text-muted-foreground uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-base font-medium text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="02"
          title="Experience"
          lead="Roles across campus communities, outreach and marketing."
        />
        <ol className="relative ml-2 border-l border-border md:ml-4">
          {experience.map((item, index) => (
            <li key={`${item.company}-${item.role}`} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
              <span
                aria-hidden
                className="absolute top-2 -left-[7px] size-3.5 rounded-full border-2 border-primary bg-background"
              />
              <Reveal delay={Math.min(index, 3) * 60}>
                <p className="text-sm font-medium text-muted-foreground">
                  <T value={item.dates} />
                  {item.location ? <span> · {item.location}</span> : null}
                </p>
                <h3 className="mt-2 font-display text-2xl text-foreground">{item.role}</h3>
                <p className="mt-1 text-base font-semibold text-primary">{item.company}</p>
                <ul className="mt-4 max-w-3xl space-y-2.5 text-base leading-relaxed text-foreground/80">
                  {item.bullets.map((bullet) => (
                    <li key={bullet.text} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary/50" />
                      <span className="min-w-0">
                        <T value={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading index="03" title="Skills" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <Reveal key={group.category} delay={(index % 3) * 80}>
              <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-soft">
                <h3 className="font-display text-xl text-foreground">{group.category}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) =>
                    item.placeholder ? (
                      <li key={item.text} className="text-sm leading-7">
                        <T value={item} />
                      </li>
                    ) : (
                      <li
                        key={item.text}
                        className="rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-secondary-foreground"
                      >
                        {item.text}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="04"
          title="Projects & Highlights"
          lead="Project work, hackathons and open-source contributions."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.title.text}
              delay={(index % 2) * 80}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft md:p-9">
                <p className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
                  {project.kind}
                </p>
                <h3 className="mt-3 font-display text-2xl leading-snug text-foreground md:text-3xl">
                  <T value={project.title} />
                </h3>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80">
                  <T value={project.summary} />
                </p>
                {project.points.length > 0 ? (
                  <ul className="mt-5 max-w-3xl space-y-2.5 text-base leading-relaxed text-foreground/80">
                    {project.points.map((point) => (
                      <li key={point.text} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary/50" />
                        <span className="min-w-0">
                          <T value={point} />
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.link ? (
                    <span className="text-sm">
                      <T value={project.link} />
                    </span>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <h3 className="font-display text-xl text-foreground">Certifications</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {certifications.map((certification) => (
              <li
                key={certification}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/85"
              >
                {certification}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, icon: Linkedin },
    { label: "GitHub", value: profile.githubLabel, href: profile.github, icon: Github },
  ];

  return (
    <section id="contact" className="scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="05"
          title="Let's connect"
          lead="Open to internships, collaborations and conversations about tech. The quickest way to reach me is by email."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {links.map((link, index) => (
            <Reveal key={link.label} delay={index * 80}>
              <a
                href={link.href}
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-primary">
                    <link.icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <p className="mt-6 text-xs font-semibold tracking-[0.15em] text-muted-foreground uppercase">
                  {link.label}
                </p>
                <p className="mt-1.5 text-base font-medium break-all text-foreground">{link.value}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {new Date().getFullYear()} Vedant Dandge</p>
          <a href="#top" className="font-medium hover:text-primary">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
