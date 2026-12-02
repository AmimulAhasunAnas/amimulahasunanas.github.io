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
  const words = title.split(" ");
  const head = words.slice(0, -1).join(" ");
  const tail = words[words.length - 1];
  return (
    <Reveal>
      <div className="mb-8 sm:mb-10">
        <p className="micro-label mb-3">
          {index} — {label}
        </p>
        <h2 className="text-4xl leading-[1.02] sm:text-5xl">
          {head ? <>{head} </> : null}
          <span className="text-accent">{tail}</span>
        </h2>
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
      <span className="font-display text-4xl font-semibold text-fg sm:text-5xl">
        <Counter value={value} />
      </span>
      <span className="text-[13px] leading-snug text-fg-2">{label}</span>
    </div>
  );
};

/* ---------- Motion graphics primitives ---------- */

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

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);
  return fine;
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
    <span ref={ref}>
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

/* Magnetic pull toward the cursor (fine pointers only, transform only). */
export const Magnetic: FC<{ children: ReactNode; strength?: number }> = ({ children, strength = 0.35 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      tx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      ty = (e.clientY - (rect.top + rect.height / 2)) * strength;
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    raf = requestAnimationFrame(loop);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [fine, reduced, strength]);

  return (
    <div ref={ref} className="magnetic inline-block">
      {children}
    </div>
  );
};

/* Subtle 3D tilt on hover (fine pointers only). */
export const Tilt: FC<{ children: ReactNode; className?: string }> = ({ children, className = "" }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${(px * 5).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg) translateZ(0)`;
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [fine, reduced]);

  return (
    <div ref={ref} className={`tilt ${className}`} style={{ transition: "transform 0.25s ease-out" }}>
      {children}
    </div>
  );
};
