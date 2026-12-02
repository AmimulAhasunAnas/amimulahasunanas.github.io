import {
  Mail,
  Phone,
  Linkedin,
  Github,
  BadgeCheck,
  GraduationCap,
  Briefcase,
  FolderGit2,
} from "lucide-react";
import {
  PERSONAL_INFO,
  EXPERIENCE,
  PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
} from "../constants";
import { Reveal, SectionHeading, Tilt } from "./CyberComponents";

/* ---------------- Hero (bento) ---------------- */


/* Below-fold sections: split into their own chunk and lazy-loaded
   from App.tsx so the hero paints first. */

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
