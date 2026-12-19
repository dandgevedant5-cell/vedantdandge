import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { Text } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export function Reveal({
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
      { threshold: 0.1 },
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
export function T({ value }: { value: Text }) {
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

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs tracking-wide",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  index,
  label,
  lead,
  accent,
  note,
  aside,
}: {
  index: string;
  label: string;
  lead: string;
  accent: string;
  note?: string;
  aside?: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <Pill className="text-primary uppercase">
        {index} / {label}
      </Pill>
      <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h2 className="max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-foreground md:text-5xl">
            {lead} <em className="font-accent font-normal text-primary">{accent}</em>
          </h2>
          {note ? <p className="mt-4 max-w-2xl text-base text-muted-foreground">{note}</p> : null}
        </div>
        {aside ? (
          <Pill className="shrink-0 self-start text-muted-foreground uppercase shadow-card lg:self-auto">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            {aside}
          </Pill>
        ) : null}
      </div>
    </Reveal>
  );
}

/** Starts moving strips only for visitors who have not asked for reduced motion. */
export function useAutoplay() {
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return [playing, () => setPlaying((value) => !value)] as const;
}

/** A strip that scrolls sideways on its own; pair it with a MarqueeToggle that stops it. */
export function Marquee({
  playing,
  duration = 40,
  reverse = false,
  children,
  className,
}: {
  playing: boolean;
  duration?: number;
  reverse?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <div
        className="animate-marquee flex w-max"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
          animationPlayState: playing ? "running" : "paused",
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center">
          {children}
        </div>
      </div>
    </div>
  );
}

export function MarqueeToggle({
  playing,
  onToggle,
  label,
}: {
  playing: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? `Pause ${label}` : `Play ${label}`}
      className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase transition-colors hover:text-primary"
    >
      {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      {playing ? "Pause" : "Play"}
    </button>
  );
}
