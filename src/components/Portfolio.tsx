import {
  MapPin,
  Download,
  Wrench,
} from "lucide-react";
import {
  PERSONAL_INFO,
  STATS,
  SKILL_LEVELS,
  SKILLS,
} from "../constants";
import { Reveal, SectionHeading, LevelBar, StatCard, KineticWords } from "./CyberComponents";
import Watchtower from "./Watchtower";

/* ---------------- Hero (bento) ---------------- */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="hero-grid cine-kenburns pointer-events-none absolute inset-0" aria-hidden />
      <div className="cine-vignette" aria-hidden />
      <div className="cine-bar top-0" aria-hidden />
      <div className="cine-bar cine-bar-bottom bottom-0" aria-hidden />
      <span className="ghost-word ghost-drift right-4 top-24 text-[11rem] lg:text-[13rem]" aria-hidden>
        SECURITY
      </span>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {/* Intro — spans two columns */}
          <Reveal className="lg:col-span-2">
            <div className="bento-card offset-frame h-full">
              <h1 className="text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
                <KineticWords text="Amimul Ahasun" />
                <br />
                <span className="text-accent">
                  <KineticWords text="Anas" />
                </span>
              </h1>
              <p className="mt-3 text-sm font-medium text-fg-2">
                {PERSONAL_INFO.title}, {PERSONAL_INFO.location}
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-2 sm:text-lg">
                {PERSONAL_INFO.heroLine}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-fg-3">
                {PERSONAL_INFO.profile}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#contact" className="btn-primary">
                  Get in touch
                </a>
                <a href={PERSONAL_INFO.cvUrl} className="btn-outline">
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

          {/* Availability / focus card, with the Watchtower figure */}
          <Reveal delay={80}>
            <div className="bento-card flex h-full flex-col gap-4">
              <div>
                <p className="card-label mb-3">Current focus</p>
                <p className="font-display text-2xl font-medium leading-snug text-fg">
                  Banking SOC detection engineering
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  QRadar and Splunk deployments, SOAR automation, and detection use cases tuned
                  against real banking traffic.
                </p>
              </div>
              <Watchtower />
              <div className="mt-auto space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-ok" aria-hidden />
                  <span className="text-fg">Open to security engineering roles</span>
                </p>
                <p className="text-fg-3">SOC implementation, SIEM architecture, threat hunting</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats row: four across, no orphan */}
        <div className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70}>
              <StatCard value={stat.value} label={stat.label} />
            </Reveal>
          ))}
        </div>

        {/* Stack card: static wrap, every tool readable */}
        <Reveal delay={120} className="mt-4 sm:mt-5">
          <div className="bento-card">
            <p className="card-label mb-4 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-fg-3" aria-hidden />
              Security stack
            </p>
            <ul className="flex flex-wrap gap-2" aria-label={`Security stack: ${SKILLS.tools.join(", ")}`}>
              {SKILLS.tools.map((tool) => (
                <li key={tool} className="chip">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Capabilities ---------------- */

export function Capabilities() {
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading
        title="Capabilities"
        blurb="Core competencies measured against production banking environments. SIEM first, with EDR, attack simulation and hunting around it."
      />
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="bento-card h-full space-y-6">
            {SKILL_LEVELS.map((skill, i) => (
              <LevelBar key={skill.name} name={skill.name} level={skill.level} lead={i === 0} />
            ))}
          </div>
        </Reveal>
        <Reveal delay={90} className="lg:col-span-2">
          <div className="bento-card h-full">
            <p className="card-label mb-4">What this covers</p>
            <ul className="space-y-3.5 text-sm leading-relaxed">
              <li>
                <span className="font-medium text-fg">SIEM engineering</span>: log onboarding,
                parsing rules, building blocks and correlation content for QRadar and Splunk.
              </li>
              <li>
                <span className="font-medium text-fg">Detection & response</span>: use cases for
                malware, brute force and insider patterns, tuned to cut false positives.
              </li>
              <li>
                <span className="font-medium text-fg">SOAR automation</span>: CP4S and SOAR
                playbooks that shorten incident response time.
              </li>
              <li>
                <span className="font-medium text-fg">Validation</span>: BAS with Picus and
                vulnerability assessment to prove controls actually fire.
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
