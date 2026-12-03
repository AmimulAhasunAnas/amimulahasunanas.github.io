import { useEffect, useRef, useState, type FC, type ReactNode } from "react";

/* Shared UI primitives for the dark bento layout.
   Content lives on opaque cards; glass is reserved for the nav layer. */

export function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

export const Reveal: FC<{
  children: ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = "", delay = 0 }) => {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

/* Vesper scene heading: bracketed mono eyebrow, oversized title,
   blurb set right like the template's bottom-right paragraph. */
export const SectionHeading: FC<{
  title: string;
  blurb?: string;
  scene?: string;
}> = ({ title, blurb, scene }) => {
  return (
    <Reveal>
      <div className="mb-10 sm:mb-14">
        <p className="scene-eyebrow mb-4">
          [ {scene ? <span className="scene-no">{scene}</span> : null}
          {scene ? " — " : ""}
          {title} ]
        </p>
        <div className="grid items-end gap-4 lg:grid-cols-5">
          <h2 className="text-5xl leading-[0.98] sm:text-6xl lg:col-span-3">{title}</h2>
          {blurb ? (
            <p className="max-w-md text-[15px] leading-relaxed text-fg-2 lg:col-span-2 lg:justify-self-end">
              {blurb}
            </p>
          ) : null}
        </div>
        <span className="scene-line" aria-hidden />
      </div>
    </Reveal>
  );
};

export const LevelBar: FC<{ name: string; level: number; lead?: boolean }> = ({ name, level, lead = false }) => {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-fg">{name}</span>
        <span className="font-mono text-xs tabular-nums text-fg-2">{level}%</span>
      </div>
      <div className="level-track" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={name}>
        <div
          className={`level-fill ${lead ? "level-fill-lead" : ""}`}
          style={{ transform: `scaleX(${visible ? level / 100 : 0})` }}
        />
      </div>
    </div>
  );
};

/* Vesper stat: numeral on the open stage, label beneath, no box. */
export const StatCard: FC<{ value: string; label: string }> = ({ value, label }) => {
  return (
    <div className="flex h-full flex-col gap-2">
      <span className="font-display text-5xl font-medium tabular-nums text-fg sm:text-6xl">
        <Counter value={value} />
      </span>
      <span className="max-w-[16rem] text-sm leading-snug text-fg-2">{label}</span>
    </div>
  );
};

/* ---------- Motion primitives ---------- */

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/* Animated number counter: counts up when scrolled into view.
   Handles values like "20+", "+35%", "−40%", "100+". */
export const Counter: FC<{ value: string }> = ({ value }) => {
  const { ref, visible } = useInView<HTMLSpanElement>();
  const reduced = usePrefersReducedMotion();
  const match = value.match(/^([+\-−]?)(\d+)(.*)$/);
  const target = match ? parseInt(match[2], 10) : 0;
  const prefix = match ? match[1] : "";
  const suffix = match ? match[3] : value;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (reduced || target === 0) {
      setCurrent(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1300;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, reduced, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {current}
      {suffix}
    </span>
  );
};

/* Kinetic headline: each word rises in sequence on load. */
export const KineticWords: FC<{ text: string; className?: string }> = ({ text, className = "" }) => {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} aria-hidden>
          <span
            className={`kinetic-word ${mounted || reduced ? "is-in" : ""}`}
            style={{ animationDelay: reduced ? "0ms" : `${120 + i * 90}ms` }}
          >
            {word}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
};
