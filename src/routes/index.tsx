import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Clock,
  Github,
  ImagePlus,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Radio,
  Send,
  Sparkles,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import {
  Marquee,
  MarqueeToggle,
  Pill,
  Reveal,
  SectionHeading,
  T,
  useAutoplay,
} from "@/components/portfolio/shared";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  about,
  certifications,
  education,
  experience,
  hero,
  profile,
  projects,
  recognition,
  skills,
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
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

const firstName = profile.name.split(" ")[0] ?? profile.name;
const initial = profile.name.charAt(0);
const container = "mx-auto max-w-6xl px-6 md:px-10";
const sectionClass = "scroll-mt-24 border-t border-border py-24 md:py-32";

function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground",
        className,
      )}
    >
      {initial}
    </span>
  );
}

function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Private browsing can block saving; the look still changes for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark look"
      className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
    >
      <Moon className="size-4 dark:hidden" />
      <Sun className="hidden size-4 dark:block" />
    </button>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 md:pt-6">
      <nav
        aria-label="Main"
        className="mx-auto w-fit max-w-full rounded-[1.75rem] border border-border bg-card/90 shadow-card backdrop-blur-md max-lg:w-full"
      >
        <div className="flex h-13 items-center justify-between gap-2 px-3 lg:gap-1">
          <a href="#top" className="mr-2 flex items-center gap-2.5 pl-1 font-mono text-sm text-foreground">
            <Monogram />
            {firstName.toLowerCase()}
          </a>
          <ul className="hidden items-center lg:flex">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Connect
              <ArrowUpRight className="size-3.5" />
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-secondary lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open ? (
          <ul className="border-t border-border px-4 py-2 lg:hidden">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-base text-foreground"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </nav>
    </header>
  );
}

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const update = () => setTime(format.format(new Date()).toUpperCase());
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <Pill className="text-foreground shadow-card">
      <Clock className="size-3.5 text-primary" />
      {time ?? "--:--"} IST
    </Pill>
  );
}

function PhotoCard() {
  const chipPositions = ["top-3 left-3", "top-8 right-3", "bottom-4 left-3", "bottom-12 right-3"];

  return (
    <div className="mx-auto w-full max-w-sm rounded-[2rem] border border-border bg-surface p-4 shadow-card">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
        <span
          aria-hidden
          className="absolute inset-x-0 top-[11%] text-center font-accent text-[4.4rem] leading-none whitespace-nowrap font-black tracking-tight text-primary/25 uppercase select-none"
        >
          {firstName}
        </span>
        {profile.photo ? (
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            fetchPriority="high"
            width={1372}
            height={1200}
            className="absolute inset-x-0 top-[27%] bottom-0 h-[73%] w-full rounded-[1.25rem] object-cover"
          />
        ) : (
          <div
            data-placeholder
            className="absolute inset-x-0 top-[27%] bottom-0 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-placeholder-border bg-placeholder px-4 text-center text-placeholder-foreground"
          >
            <ImagePlus className="size-6" />
            <p className="text-sm font-medium">[Your photo goes here]</p>
          </div>
        )}
        {hero.chips.map((chip, index) => (
          <span
            key={chip}
            className={cn(
              "absolute inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-foreground shadow-card",
              chipPositions[index] ?? "hidden",
            )}
          >
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            {chip}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 rounded-full border border-border bg-background px-4 py-2.5 font-mono text-[11px] tracking-wider uppercase">
        <span className="text-foreground">01 — Profile</span>
        <span className="flex min-w-0 items-center gap-1.5 text-primary">
          <Sparkles className="size-3 shrink-0" />
          <span className="truncate">{profile.role}</span>
        </span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative scroll-mt-28 overflow-hidden">
      <div className={cn(container, "relative pt-14 pb-20 md:pt-20 md:pb-28")}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <Reveal className="flex flex-wrap items-center gap-2.5">
              <LocalTime />
              <Pill className="text-muted-foreground">
                <Radio className="size-3.5 shrink-0 text-primary" />
                <span className="font-semibold text-primary uppercase">Currently:</span>
                <span className="truncate">{hero.currently}</span>
              </Pill>
            </Reveal>
            <Reveal delay={80} className="mt-3">
              <Pill className="text-success">
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-success" />
                <span className="truncate">{hero.status}</span>
              </Pill>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-8 font-mono text-sm tracking-wider text-muted-foreground uppercase">
                {profile.name} — {profile.role}
              </p>
              <h1 className="mt-3 text-5xl leading-[1.02] font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
                {hero.titleLead}
                <br />
                <em className="font-accent font-normal text-primary">{hero.titleAccent}</em>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{hero.intro}</p>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-card transition-transform hover:-translate-y-0.5"
                >
                  Explore Projects
                  <ArrowDown className="size-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary/50"
                >
                  <Mail className="size-4 text-primary" />
                  Contact Me
                </a>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-7">
                {hero.stats.map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <dd className="font-mono text-3xl text-foreground">
                      {stat.value}
                      <span className="text-primary">{stat.suffix}</span>
                    </dd>
                    <dt className="mt-1.5 text-sm font-semibold text-foreground">{stat.label}</dt>
                    <dd className="mt-0.5 font-mono text-[11px] leading-snug text-muted-foreground">
                      {stat.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <PhotoCard />
          </Reveal>
        </div>
        <a
          href="#about"
          className="mx-auto mt-16 flex w-fit flex-col items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase hover:text-primary"
        >
          Scroll to explore
          <ArrowDown className="size-3.5 text-primary" />
        </a>
      </div>
    </section>
  );
}

function CodeCard() {
  const lines: { indent: number; key?: string; value: string; plain?: boolean }[] = [
    { indent: 0, value: "export const engineer = {", plain: true },
    { indent: 1, key: "name", value: `"${profile.name}",` },
    { indent: 1, key: "role", value: `"${profile.role}",` },
    { indent: 1, key: "location", value: `"${profile.location}",` },
    { indent: 1, value: "education: {", plain: true },
    ...about.facts.map((fact) => ({
      indent: 2,
      key: fact.label.toLowerCase(),
      value: `"${fact.value}",`,
    })),
    { indent: 1, value: "},", plain: true },
    { indent: 1, key: "strengths", value: "[" },
    ...about.strengths.map((strength) => ({ indent: 2, value: `"${strength}",` })),
    { indent: 1, value: "],", plain: true },
    { indent: 1, key: "mission", value: `"${profile.tagline}",` },
    { indent: 0, value: "};", plain: true },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground">
        <span className="flex items-center gap-2 text-foreground">
          <span aria-hidden className="size-2 rounded-full bg-primary" />
          {firstName.toLowerCase()}.profile.ts
        </span>
        <span>TypeScript</span>
      </div>
      <ol className="overflow-x-auto py-4 font-mono text-[13px] leading-7">
        {lines.map((line, index) => (
          <li key={index} className="flex gap-4 px-5 whitespace-nowrap">
            <span aria-hidden className="w-5 shrink-0 text-right text-muted-foreground/60 select-none">
              {index + 1}
            </span>
            <span style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
              {line.key ? <span className="text-foreground">{line.key}: </span> : null}
              <span className={line.plain || line.value === "[" ? "text-muted-foreground" : "text-primary"}>
                {line.value}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <div className="flex items-center justify-between border-t border-border px-5 py-2.5 font-mono text-[11px] text-muted-foreground">
        <span className="text-success">0 errors, 0 warnings</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}

function About() {
  const [lead, ...rest] = about.paragraphs;

  return (
    <section id="about" className={sectionClass}>
      <div className={container}>
        <SectionHeading index="01" label="About & Identity" lead="A student engineer with" accent="strong fundamentals." />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0">
            <CodeCard />
          </Reveal>
          <Reveal delay={120} className="min-w-0">
            <h3 className="text-2xl leading-snug font-semibold tracking-tight text-foreground">{lead}</h3>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-7 sm:grid-cols-4">
              {about.facts.map((fact) => (
                <div key={fact.label} className="min-w-0">
                  <dt className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.slice(0, 4).map((group, index) => (
            <Reveal key={group.category} delay={index * 70}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card transition-transform hover:-translate-y-1">
                <p className="font-mono text-[11px] text-primary">0{index + 1}</p>
                <h4 className="mt-2 text-lg font-semibold text-foreground">{group.category}</h4>
                <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
                  {group.items
                    .filter((item) => !item.placeholder)
                    .map((item) => item.text)
                    .join(" • ")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillChip({ children }: { children: string }) {
  return (
    <span className="mr-3 inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5 font-mono text-sm text-foreground shadow-card">
      <span aria-hidden className="size-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}

function Skills() {
  const [filter, setFilter] = useState("All");
  const [playing, togglePlaying] = useAutoplay();
  const all = skills.flatMap((group) => group.items.map((item) => ({ ...item, category: group.category })));
  const real = all.filter((item) => !item.placeholder).map((item) => item.text);
  const unique = [...new Set(real)];
  const half = Math.ceil(unique.length / 2);
  // Each row repeats its items so the strip is always wider than the screen.
  const rowA = [...unique.slice(0, half), ...unique.slice(0, half)];
  const rowB = [...unique.slice(half), ...unique.slice(half)];
  const shown = filter === "All" ? all : all.filter((item) => item.category === filter);

  return (
    <section id="skills" className={sectionClass}>
      <div className={container}>
        <SectionHeading
          index="02"
          label="Technical Capabilities"
          lead="A growing"
          accent="technical toolkit."
          note="Languages, web technologies and AI skills from coursework, projects and hackathons."
          aside={`${unique.length} skills · ${skills.length} groups`}
        />
      </div>
      <Reveal>
        <Marquee playing={playing} duration={45}>
          {rowA.map((skill, index) => (
            <SkillChip key={index}>{skill}</SkillChip>
          ))}
        </Marquee>
        <Marquee playing={playing} duration={50} reverse className="mt-3">
          {rowB.map((skill, index) => (
            <SkillChip key={index}>{skill}</SkillChip>
          ))}
        </Marquee>
        <div className={cn(container, "mt-4 flex justify-end")}>
          <MarqueeToggle playing={playing} onToggle={togglePlaying} label="skills strip" />
        </div>
      </Reveal>
      <div className={cn(container, "mt-10")}>
        <Reveal>
          <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-card md:p-10">
            <div className="flex flex-col gap-6 border-b border-border pb-7 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0">
                <h3 className="flex items-center gap-3 text-2xl font-semibold text-foreground">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-primary">
                    <Layers className="size-4" />
                  </span>
                  Complete Toolkit
                </h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Filter skills by group to see everything in one place.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 rounded-2xl border border-border p-1.5 lg:max-w-md">
                {["All", ...skills.map((group) => group.category)].map((name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={filter === name}
                    onClick={() => setFilter(name)}
                    className={cn(
                      "rounded-xl px-3 py-1.5 font-mono text-xs transition-colors",
                      filter === name
                        ? "bg-primary font-semibold text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {shown.map((item) =>
                item.placeholder ? (
                  <li key={`${item.category}-${item.text}`} className="py-1.5 text-sm">
                    <T value={item} />
                  </li>
                ) : (
                  <li
                    key={`${item.category}-${item.text}`}
                    className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface py-1.5 pr-1.5 pl-3.5 font-mono text-sm text-foreground"
                  >
                    <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                    {item.text}
                    <span className="rounded-md bg-accent px-2 py-0.5 text-[10px] tracking-wider text-accent-foreground uppercase">
                      {item.category}
                    </span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Projects() {
  const total = String(projects.length).padStart(2, "0");

  return (
    <section id="projects" className={sectionClass}>
      <div className={container}>
        <SectionHeading
          index="03"
          label="Selected Works"
          lead="Projects and hackathons built for"
          accent="real problems."
          aside={`${total} featured`}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");
            return (
              <Reveal
                key={project.title.text}
                delay={(index % 2) * 80}
                className={index === 0 ? "md:col-span-2" : ""}
              >
                <article className="flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-6 shadow-card transition-transform hover:-translate-y-1 md:p-8">
                  <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-xs tracking-wider uppercase">
                    <span className="text-primary">
                      {number} — {project.kind}
                    </span>
                    <span className="text-muted-foreground">
                      {number} / {total}
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl leading-snug font-semibold tracking-tight text-foreground">
                    <T value={project.title} />
                  </h3>
                  <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
                    <T value={project.summary} />
                  </p>
                  {project.tags.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {project.points.length > 0 ? (
                    <ul className="dot-grid mt-6 space-y-2 rounded-2xl border border-border p-4">
                      {project.points.map((point, pointIndex) => (
                        <li
                          key={point.text}
                          className="flex gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-foreground"
                        >
                          <span className="font-mono text-xs leading-6 text-primary">
                            {String(pointIndex + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0">
                            <T value={point} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {project.link ? (
                    <p className="mt-auto pt-6 text-sm">
                      <T value={project.link} />
                    </p>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const items = [{ ...education, kind: "Education" }, ...experience.map((item) => ({ ...item, kind: "Role" }))];

  return (
    <section id="journey" className={sectionClass}>
      <div className={container}>
        <SectionHeading
          index="04"
          label="Trajectory & Timeline"
          lead="The road of engineering, communities and"
          accent="leadership."
          aside={`${items.length} milestones`}
        />
        <ol className="relative border-l border-border md:ml-44">
          {items.map((item, index) => (
            <li key={`${item.company}-${item.role}`} className="relative pb-8 pl-7 last:pb-0 md:pl-10">
              <span
                aria-hidden
                className="absolute top-7 -left-[6px] size-3 rounded-full border-2 border-primary bg-background"
              />
              <Reveal delay={Math.min(index, 3) * 60}>
                <p className="mb-2 font-mono text-xs text-muted-foreground md:absolute md:top-6 md:-left-44 md:mb-0 md:w-36 md:text-right">
                  <T value={item.dates} />
                </p>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                  <p className="font-mono text-[11px] tracking-wider text-primary uppercase">
                    {item.kind}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{item.company}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/85">
                    {item.bullets.map((bullet) => (
                      <li key={bullet.text} className="flex gap-3">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/60" />
                        <span className="min-w-0">
                          <T value={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section id="awards" className={sectionClass}>
      <div className={container}>
        <SectionHeading
          index="05"
          label="Recognition & Credentials"
          lead="Hackathons, conferences and"
          accent="certifications."
          aside="SIH · IEEE · Open Source"
        />
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 shadow-card md:p-10">
            <Trophy
              aria-hidden
              className="pointer-events-none absolute -right-8 -bottom-10 size-56 text-secondary"
              strokeWidth={1}
            />
            <div className="relative">
              <Pill className="border-success/30 bg-success/10 text-success uppercase">
                <Trophy className="size-3.5" />
                Hackathons & campus leadership
              </Pill>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {recognition.map((item) => (
                  <div key={item.tag} className="rounded-2xl border border-border bg-card/80 p-6">
                    <p className="font-mono text-[11px] tracking-wider text-primary uppercase">{item.tag}</p>
                    <h3 className="mt-2 text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      <T value={item.detail} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <h3 className="text-xl font-semibold text-foreground">Certifications</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {certifications.map((certification, index) => (
              <li
                key={certification}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-card"
              >
                <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 text-sm font-medium text-foreground">{certification}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function MessageForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`);
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] border border-border bg-card p-6 shadow-card md:p-8">
      <h3 className="text-xl font-semibold text-foreground">Send a Message</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">
        This opens your email app with the message ready to send.
      </p>
      <div className="mt-6 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="contact-name" className="font-mono text-xs tracking-wider uppercase">
            Your name
          </Label>
          <Input
            id="contact-name"
            required
            maxLength={100}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-11 bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-message" className="font-mono text-xs tracking-wider uppercase">
            Message
          </Label>
          <Textarea
            id="contact-message"
            required
            maxLength={1500}
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="bg-background"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Open in email app
          <Send className="size-4" />
        </button>
      </div>
    </form>
  );
}

function Contact() {
  const links = [
    { label: "GitHub", value: profile.githubLabel, href: profile.github, icon: Github },
    { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, icon: Linkedin },
  ];

  return (
    <section id="contact" className={sectionClass}>
      <div className={container}>
        <SectionHeading
          index="06"
          label="Get in Touch"
          lead="Let's build a"
          accent="tech future together."
          note="The quickest way to reach me is by email."
        />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal className="min-w-0 space-y-8">
            <div>
              <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">Direct contact</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-block text-xl font-semibold break-all text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary md:text-2xl"
              >
                {profile.email}
              </a>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                Network & profiles
              </p>
              <ul className="mt-3 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-card transition-colors hover:border-primary/50"
                    >
                      <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent text-primary">
                        <link.icon className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-foreground">{link.label}</span>
                        <span className="block truncate font-mono text-xs text-muted-foreground">
                          {link.value}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 shrink-0 text-primary" />
              Based in {profile.location}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <MessageForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const ticker = [...hero.ticker, ...hero.ticker];
  const statements = [...hero.statements, ...hero.statements];
  const [playing, togglePlaying] = useAutoplay();

  return (
    <footer>
      <div className="border-y border-border py-5">
        <Marquee playing={playing} duration={40}>
          {ticker.map((item, index) => (
            <span
              key={index}
              className="flex items-center font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase"
            >
              {item}
              <span aria-hidden className="mx-8 text-primary">
                •
              </span>
            </span>
          ))}
        </Marquee>
      </div>
      <div className="border-b border-border bg-card py-10 md:py-14">
        <Marquee playing={playing} duration={35} reverse>
          {statements.map((item, index) => (
            <span
              key={index}
              className="flex items-center font-accent text-5xl tracking-tight text-foreground uppercase italic md:text-7xl"
            >
              {item}
              <Sparkles aria-hidden className="mx-8 size-6 text-primary md:mx-10" />
            </span>
          ))}
        </Marquee>
      </div>
      <div className="bg-card">
        <div className={cn(container, "py-12")}>
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Monogram />
                <span className="font-mono text-lg text-foreground">{profile.name}</span>
                <span className="font-mono text-xs text-muted-foreground">• {profile.role}</span>
              </p>
              <p className="mt-3 max-w-sm font-mono text-xs leading-relaxed text-muted-foreground">
                {profile.headline}
              </p>
              <div className="mt-5 flex gap-2">
                {[
                  { label: "GitHub", href: profile.github, icon: Github },
                  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
                  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                  >
                    <link.icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-5 md:items-end">
              <MarqueeToggle playing={playing} onToggle={togglePlaying} label="footer strips" />
              <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
                {sections.slice(1).map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="hover:text-primary">
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#top"
                className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-border px-5 font-mono text-xs font-semibold text-foreground hover:border-primary/50"
              >
                Back to Top
                <ArrowUp className="size-3.5 text-primary" />
              </a>
            </div>
          </div>
          <p className="mt-10 border-t border-border pt-6 font-mono text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
