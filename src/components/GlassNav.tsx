import { useEffect, useRef, useState } from "react";
import { Shield, Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../constants";
import { Magnetic } from "./CyberComponents";

/* Liquid Glass navigation — glass lives on the functional layer only.
   Content scrolls underneath and refracts through the capsule. */

const LINKS = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#credentials", label: "Credentials" },
];

export default function GlassNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = progressRef.current;
        if (!el) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        el.style.transform = `scaleX(${p})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary"
        className={`liquid-glass relative mx-auto flex max-w-6xl items-center justify-between gap-2 overflow-hidden rounded-full py-2 pl-4 pr-2 transition-all duration-300 ${
          scrolled ? "shadow-2xl" : ""
        }`}
      >
        <div
          ref={progressRef}
          aria-hidden
          className="scroll-progress absolute inset-x-6 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-accent to-accent-2"
          style={{ transform: "scaleX(0)" }}
        />
        <a href="#top" className="flex min-h-[44px] items-center gap-2.5" aria-label={`${PERSONAL_INFO.shortName} — home`}>
          <span className="liquid-glass-strong flex h-9 w-9 items-center justify-center rounded-full">
            <Shield className="h-4.5 w-4.5 text-accent" aria-hidden />
          </span>
          <span className="hidden font-display text-[15px] font-semibold text-fg min-[420px]:block">
            {PERSONAL_INFO.shortName}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Magnetic>
            <a
              href="#contact"
              className="liquid-glass-strong flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold text-fg transition-transform duration-200 active:scale-95"
            >
              Contact
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </Magnetic>
          <button
            type="button"
            className="nav-link flex h-11 w-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="liquid-glass mx-auto mt-2 max-w-6xl rounded-3xl p-2 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link flex min-h-[44px] items-center rounded-2xl px-4"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
