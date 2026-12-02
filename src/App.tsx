import { Suspense, lazy, memo, useEffect, useRef } from "react";
import { Plus } from "lucide-react";
import GlassNav from "./components/GlassNav";
import ConsoleStrip from "./components/CyberConsole";
import { Hero, Capabilities } from "./components/Portfolio";
import { usePrefersReducedMotion } from "./components/CyberComponents";

/* Below-fold sections load as separate chunks (code splitting): the hero
   paints first, the rest streams in behind a skeleton placeholder. */
const Experience = lazy(() =>
  import("./components/Sections").then((m) => ({ default: m.Experience })),
);
const Projects = lazy(() =>
  import("./components/Sections").then((m) => ({ default: m.Projects })),
);
const Credentials = lazy(() =>
  import("./components/Sections").then((m) => ({ default: m.Credentials })),
);
const Contact = lazy(() =>
  import("./components/Sections").then((m) => ({ default: m.Contact })),
);

/* Memoized: static sections never re-render when siblings animate. */
const HeroM = memo(Hero);
const CapabilitiesM = memo(Capabilities);

function SectionSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16" aria-hidden>
      <div className="h-4 w-40 animate-pulse rounded bg-card-2" />
      <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-card-2" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="h-40 animate-pulse rounded-md bg-card" />
        <div className="h-40 animate-pulse rounded-md bg-card" />
      </div>
    </div>
  );
}

/* Dark bento portfolio with a Liquid Glass navigation layer and
   motion graphics: kinetic headline, aurora drift, animated counters,
   tools marquee, magnetic pills, 3D-tilt project cards, a typing SOC
   console, scroll progress, cursor glow and film grain.
   All motion is transform/opacity only and respects reduced-motion. */

function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = 200;
    let cx = tx;
    let cy = ty;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `translate3d(${cx - 210}px, ${cy - 210}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [reduced]);

  if (reduced) return null;
  return <div ref={ref} className="cursor-glow" aria-hidden />;
}

function Grain() {
  return (
    <svg className="grain" aria-hidden>
      <filter id="grain-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-noise)" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink">
      <CursorGlow />
      <Grain />
      <GlassNav />
      <main className="relative z-[2]">
        <HeroM />
        <ConsoleStrip />
        <CapabilitiesM />
        <Suspense fallback={<SectionSkeleton />}>
          <Experience />
          <Projects />
          <Credentials />
          <Contact />
        </Suspense>
      </main>
      <a
        href="#contact"
        aria-label="Contact"
        className="fab fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <Plus className="h-6 w-6" aria-hidden />
      </a>
    </div>
  );
}
