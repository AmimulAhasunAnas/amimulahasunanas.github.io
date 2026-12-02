import {
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Github,
  Download,
  BadgeCheck,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import {
  PERSONAL_INFO,
  STATS,
  SKILL_LEVELS,
  SKILLS,
  EXPERIENCE,
  PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
} from "../constants";
import { Reveal, SectionHeading, LevelBar, StatCard, KineticWords, Tilt, Magnetic } from "./CyberComponents";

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

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading index="02" label="Experience" title="Operational history" />
      <div className="space-y-4 sm:space-y-5">
        {EXPERIENCE.map((job, i) => (
          <Reveal key={job.company} delay={i * 60}>
            <article className="bento-card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2.5 text-2xl">
                    <Briefcase className="h-5 w-5 text-accent" aria-hidden />
                    {job.role}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-fg-2">{job.company}</p>
                </div>
                <span className="chip font-mono text-[11px]">{job.period}</span>
              </div>
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 text-sm leading-relaxed md:grid-cols-2">
                {job.highlights.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading
        index="03"
        label="Portfolio"
        title="Active operations"
        blurb="Banking SIEM programs delivered end to end — architecture, onboarding, detection content and measured outcomes."
      />
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 80}>
            <Tilt className="h-full">
            <article className="bento-card flex h-full flex-col">
              <div className="flex items-start justify-between gap-3">
                <span className="micro-label flex items-center gap-2">
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden />
                  OP #{String(i + 1).padStart(3, "0")}
                </span>
                <span className="chip font-mono text-[11px]">{project.period}</span>
              </div>
              <h3 className="mt-4 text-2xl leading-snug">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed">{project.description}</p>

              {"impact" in project && project.impact ? (
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {project.impact.map((line) => {
                    const match = line.match(/(\d+%)/);
                    const value = match ? match[1] : "";
                    const label = line.replace(/by \d+%/, "").replace(/\s+/g, " ").trim();
                    return (
                      <div key={line} className="rounded-2xl border border-line bg-card-2 px-3 py-3 text-center">
                        <p className="font-display text-xl font-semibold text-accent">{value}</p>
                        <p className="mt-1 text-[11px] leading-tight text-fg-3">{label}</p>
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {"tools" in project && project.tools ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="chip">
                      {tool}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Credentials ---------------- */

export function Credentials() {
  return (
    <section id="credentials" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading index="04" label="Certifications" title="Verified credentials" />
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="bento-card h-full">
            <div className="grid gap-2.5 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <p key={cert} className="flex items-start gap-2.5 rounded-2xl border border-line bg-card-2 px-3.5 py-3 text-sm">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <span className="font-medium text-fg">{cert}</span>
                </p>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={90} className="lg:col-span-2">
          <div className="bento-card h-full">
            <p className="micro-label mb-4 flex items-center gap-2">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden />
              Education
            </p>
            <div className="space-y-5">
              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="border-b border-line pb-4 last:border-none last:pb-0">
                  <p className="font-display text-[15px] font-semibold text-fg">{edu.institution}</p>
                  <p className="mt-1 text-sm">{edu.degree}</p>
                  <p className="mt-1.5 flex items-center gap-3 text-xs text-fg-3">
                    <span className="font-mono">{edu.period}</span>
                    <span className="text-accent">{edu.result}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-28 pt-24 sm:px-6 sm:pt-32">
      <Reveal>
        <div className="bento-card relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(closest-side, rgba(185,28,36,0.55), transparent)" }}
            aria-hidden
          />
          <div className="relative">
            <p className="micro-label mb-3">05 — Contact</p>
            <h2 className="max-w-xl text-4xl leading-[1.02] sm:text-5xl">
              Let's secure the next <span className="text-accent">environment</span> together.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed">
              SIEM deployments, SOC build-outs, detection tuning — if it involves logs and
              adversaries, it's my home ground.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="liquid-glass-strong flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold text-fg transition-transform duration-200 active:scale-95"
              >
                <Mail className="h-4 w-4" aria-hidden />
                {PERSONAL_INFO.email}
              </a>
              <a
                href={`tel:${PERSONAL_INFO.mobile}`}
                className="flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent/50"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {PERSONAL_INFO.mobile}
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent/50"
              >
                <Linkedin className="h-4 w-4" aria-hidden />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent/50"
              >
                <Github className="h-4 w-4" aria-hidden />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 text-xs text-fg-3">
        <p>
          © {new Date().getFullYear()} {PERSONAL_INFO.shortName} · {PERSONAL_INFO.title}
        </p>
        <p className="font-mono">Splunk · IBM QRadar · SOAR · Threat Hunting</p>
      </footer>
    </section>
  );
}
