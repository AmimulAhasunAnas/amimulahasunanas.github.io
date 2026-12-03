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

/* Plain professional heading: the section name is the heading.
   No numbered eyebrow, no coloured tail word. */
export const SectionHeading: FC<{
  title: string;
  blurb?: string;
}> = ({ title, blurb }) => {
  return (
    <Reveal>
      <div className="mb-8 sm:mb-10">
        <h2 className="text-4xl leading-[1.02] sm:text-5xl">{title}</h2>
        <span className="scene-line" aria-hidden />
        {blurb ? <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{blurb}</p> : null}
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

export const StatCard: FC<{ value: string; label: string }> = ({ value, label }) => {
  return (
    <div className="bento-card flex h-full flex-col justify-between gap-3">
      <span className="font-display text-4xl font-medium tabular-nums text-fg sm:text-5xl">
        <Counter value={value} />
      </span>
      <span className="text-sm leading-snug text-fg-2">{label}</span>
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
