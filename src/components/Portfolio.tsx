import {
  MapPin,
  Download,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import {
  PERSONAL_INFO,
  STATS,
  SKILL_LEVELS,
  SKILLS,
} from "../constants";
import { Reveal, SectionHeading, LevelBar, StatCard, KineticWords, Magnetic } from "./CyberComponents";

/* ---------------- Hero (bento) ---------------- */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <span className="ghost-word right-[-2%] top-16 text-[22vw] lg:text-[15rem]" aria-hidden>
        SECURITY
      </span>
      <div
        className="aurora aurora-a -top-40 left-[8%] h-96 w-[36rem] opacity-25"
        style={{ background: "radial-gradient(closest-side, rgba(185,28,36,0.45), transparent)" }}
        aria-hidden
      />
      <div
        className="aurora aurora-b -top-24 right-[4%] h-80 w-[28rem] opacity-20"
        style={{ background: "radial-gradient(closest-side, rgba(229,75,75,0.35), transparent)" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {/* Intro — spans two columns */}
          <Reveal className="lg:col-span-2">
            <div className="bento-card offset-frame h-full">
              <p className="micro-label mb-4 flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
              </p>
              <h1 className="text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
                <KineticWords text="Amimul Ahasun" />
                <br />
                <span className="text-accent">
                  <KineticWords text="Anas" />
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-2 sm:text-lg">
                {PERSONAL_INFO.heroLine}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-fg-3">
                {PERSONAL_INFO.profile}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href="#contact"
                    className="liquid-glass-strong flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold text-fg transition-transform duration-200 active:scale-95"
                  >
                    Get in touch
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </Magnetic>
                <a
                  href={PERSONAL_INFO.cvUrl}
                  className="flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent/50"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  Download CV
                </a>
                <span className="flex items-center gap-1.5 text-sm text-fg-3">
                  <MapPin className="h-4 w-4" aria-hidden />
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Availability / focus card */}
          <Reveal delay={80}>
            <div className="bento-card flex h-full flex-col justify-between gap-6">
              <div>
                <p className="micro-label mb-3">Current focus</p>
                <p className="font-display text-2xl font-semibold uppercase leading-snug tracking-wide text-fg">
                  Banking SOC detection engineering
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  QRadar and Splunk deployments, SOAR automation, and detection use cases tuned
                  against real banking traffic.
                </p>
              </div>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden />
                  <span className="text-fg">Open to security engineering roles</span>
                </p>
                <p className="text-fg-3">SOC implementation · SIEM architecture · Threat hunting</p>
              </div>
            </div>
          </Reveal>

          {/* Stats row */}
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70} className={i === 3 ? "lg:col-span-1" : ""}>
              <StatCard value={stat.value} label={stat.label} />
            </Reveal>
          ))}

          {/* Stack card */}
          <Reveal delay={120} className="lg:col-span-2">
            <div className="bento-card h-full">
              <p className="micro-label mb-4 flex items-center gap-2">
                <Wrench className="h-3.5 w-3.5" aria-hidden />
                Security stack
              </p>
              <div className="marquee" aria-label={`Security stack: ${SKILLS.tools.join(", ")}`}>
                <div className="marquee-track py-0.5">
                  {[...SKILLS.tools, ...SKILLS.tools].map((tool, i) => (
                    <span key={`${tool}-${i}`} className="chip shrink-0" aria-hidden={i >= SKILLS.tools.length}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Capabilities ---------------- */

export function Capabilities() {
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading
        index="01"
        label="Capabilities"
        title="Technical arsenal"
        blurb="Core competencies measured against production banking environments — SIEM first, with EDR, attack simulation and hunting around it."
      />
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="bento-card h-full space-y-6">
            {SKILL_LEVELS.map((skill) => (
              <LevelBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </div>
        </Reveal>
        <Reveal delay={90} className="lg:col-span-2">
          <div className="bento-card h-full">
            <p className="micro-label mb-4">What this covers</p>
            <ul className="space-y-3.5 text-sm leading-relaxed">
              <li>
                <span className="font-medium text-fg">SIEM engineering</span> — log onboarding,
                parsing rules, building blocks and correlation content for QRadar and Splunk.
              </li>
              <li>
                <span className="font-medium text-fg">Detection & response</span> — use cases for
                malware, brute force and insider patterns, tuned to cut false positives.
              </li>
              <li>
                <span className="font-medium text-fg">SOAR automation</span> — CP4S and SOAR
                playbooks that shorten incident response time.
              </li>
              <li>
                <span className="font-medium text-fg">Validation</span> — BAS with Picus and
                vulnerability assessment to prove controls actually fire.
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */

