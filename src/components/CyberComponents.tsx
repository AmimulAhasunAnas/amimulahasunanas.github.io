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
}

export const SectionHeading: FC<{
  index: string;
  label: string;
  title: string;
  blurb?: string;
}> = ({ index, label, title, blurb }) => {
  return (
    <Reveal>
      <div className="mb-8 sm:mb-10">
        <p className="micro-label mb-3">
          {index} — {label}
        </p>
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
        {blurb ? <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{blurb}</p> : null}
      </div>
    </Reveal>
  );
}

export const LevelBar: FC<{ name: string; level: number }> = ({ name, level }) => {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-fg">{name}</span>
        <span className="font-mono text-xs text-accent">{level}%</span>
      </div>
      <div className="level-track" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={name}>
        <div className="level-fill" style={{ width: visible ? `${level}%` : "0%" }} />
      </div>
    </div>
  );
}

export const StatCard: FC<{ value: string; label: string }> = ({ value, label }) => {
  return (
    <div className="bento-card flex flex-col justify-between gap-3">
      <span className="font-display text-3xl font-bold text-fg sm:text-4xl">{value}</span>
      <span className="text-[13px] leading-snug text-fg-2">{label}</span>
    </div>
  );
}
