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
import { useEffect, useState } from "react";
import { Reveal, SectionHeading, LevelBar, StatCard, KineticWords } from "./CyberComponents";
import Watchtower from "./Watchtower";
import ParticleForm from "./ParticleForm";

/* Live Dhaka clock for the hero strip: the SOC never sleeps, and neither
   does the timestamp. Updates once a second, tabular numerals. */
function DhakaClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
  return (
    <span className="font-mono text-xs tabular-nums text-fg-2" aria-label={`Current time in Dhaka: ${time}`}>
      DHAKA {time} +06
    </span>
  );
}

/* ---------------- Hero (Vesper stage over the bento system) ---------------- */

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
        {/* Vesper stage: open headline left, pointer-reactive particle form right */}
        <div className="grid items-center gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <p className="micro-labels mb-5">[ Banking SOC · SIEM Engineering ]</p>
            <h1 className="text-6xl leading-[0.96] sm:text-7xl lg:text-8xl">
              <KineticWords text="Amimul Ahasun" />
              <br />
              <span className="text-accent">
                <KineticWords text="Anas" />
              </span>
            </h1>
            <p className="mt-4 text-sm font-medium text-fg-2">
              {PERSONAL_INFO.title}, {PERSONAL_INFO.location}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-2 sm:text-lg">
              {PERSONAL_INFO.heroLine}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-fg-3">
              {PERSONAL_INFO.profile}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
          </Reveal>

          <Reveal delay={100} className="lg:col-span-2">
            <div className="vesper-stage">
              <ParticleForm />
              <p className="micro-labels mt-2 text-center">[ Living interface · move your pointer ]</p>
            </div>
          </Reveal>
        </div>

        {/* Vesper info strip: hairline, micro-labels left, availability right */}
        <Reveal delay={140}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="micro-labels">Splunk · IBM QRadar · SOAR · UEBA</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <DhakaClock />
              <p className="flex items-center gap-2 text-sm">
                <span className="inline-block h-2 w-2 rounded-full bg-ok" aria-hidden />
                <span className="text-fg">Open to security engineering roles</span>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Stats strip: numerals on the open stage, hairline dividers */}
        <div className="stat-strip mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70}>
              <StatCard value={stat.value} label={stat.label} />
            </Reveal>
          ))}
        </div>

        {/* Focus + stack: bento row under the stage */}
        <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-3">
          <Reveal>
            <div className="bento-card offset-frame flex h-full flex-col gap-4">
              <div>
                <p className="card-label mb-3">Current focus</p>
                <p className="font-display text-2xl font-medium leading-snug text-fg">
                  Banking SOC detection engineering
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  QRadar and Splunk deployments. SOAR automation. Detection use cases tuned
                  against real banking traffic.
                </p>
              </div>
              <Watchtower />
              <p className="mt-auto text-sm text-fg-3">
                SOC implementation, SIEM architecture, threat hunting
              </p>
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-2">
            <div className="bento-card h-full">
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
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-fg-3">
                Every tool here earns its place the same way: it feeds the SIEM, or it proves the
                SIEM works.
              </p>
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
        scene="01"
        title="Capabilities"
        blurb="Measured on production banking traffic, not in a lab. SIEM first. Everything else exists to make the SIEM smarter."
      />
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
        <Reveal className="lg:col-span-3">
          <div className="space-y-7">
            {SKILL_LEVELS.map((skill, i) => (
              <LevelBar key={skill.name} name={skill.name} level={skill.level} lead={i === 0} />
            ))}
          </div>
        </Reveal>
        <Reveal delay={90} className="lg:col-span-2">
          <p className="micro-labels mb-2">[ What this covers ]</p>
          <div>
            {[
              ["SIEM engineering", "Log onboarding, parsing, building blocks and correlation content for QRadar and Splunk."],
              ["Detection & response", "Use cases for malware, brute force and insider patterns. Tuned until false positives fall."],
              ["SOAR automation", "CP4S and SOAR playbooks that cut incident response time."],
              ["Validation", "BAS with Picus and vulnerability assessment. Controls are proven, not assumed."],
            ].map(([head, body]) => (
              <div key={head} className="vesper-row">
                <p className="font-display text-lg font-medium text-fg">{head}</p>
                <p className="mt-1.5 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
