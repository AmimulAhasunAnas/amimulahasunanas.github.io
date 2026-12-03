import {
  Mail,
  Phone,
  Linkedin,
  Github,
  BadgeCheck,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import {
  PERSONAL_INFO,
  EXPERIENCE,
  PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
} from "../constants";
import { Reveal, SectionHeading } from "./CyberComponents";

/* Below-fold sections: split into their own chunk and lazy-loaded
   from App.tsx so the hero paints first. */

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading title="Experience" />
      <div className="space-y-4 sm:space-y-5">
        {EXPERIENCE.map((job, i) => (
          <Reveal key={job.company} delay={i * 60}>
            <article className="bento-card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2.5 text-2xl">
                    <Briefcase className="h-5 w-5 text-fg-3" aria-hidden />
                    {job.role}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-fg-2">{job.company}</p>
                </div>
                <span className="font-mono text-xs tabular-nums text-fg-3">{job.period}</span>
              </div>
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 text-sm leading-relaxed md:grid-cols-2">
                {job.highlights.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fg-3" aria-hidden />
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
        title="Projects"
        blurb="Banking SIEM programs delivered end to end: architecture, onboarding, detection content and measured outcomes."
      />
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 80}>
            <article className="bento-card flex h-full flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-2xl leading-snug">{project.title}</h3>
                <span className="shrink-0 font-mono text-xs tabular-nums text-fg-3">{project.period}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed">{project.description}</p>

              {"impact" in project && project.impact ? (
                <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
                  {project.impact.map((line) => {
                    const match = line.match(/(\d+%)/);
                    const value = match ? match[1] : "";
                    const label = line.replace(/by \d+%/, "").replace(/\s+/g, " ").trim();
                    return (
                      <div key={line} className="rounded border border-line bg-card-2 px-3 py-3 text-center">
                        <p className="font-display text-xl font-medium tabular-nums text-fg">{value}</p>
                        <p className="mt-1 text-xs leading-tight text-fg-3">{label}</p>
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {"tools" in project && project.tools ? (
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {project.tools.map((tool) => (
                    <span key={tool} className="chip">
                      {tool}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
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
      <SectionHeading title="Certifications" />
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="bento-card h-full">
            <div className="grid gap-2.5 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <p key={cert} className="flex items-start gap-2.5 rounded border border-line bg-card-2 px-3.5 py-3 text-sm">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-fg-3" aria-hidden />
                  <span className="font-medium text-fg">{cert}</span>
                </p>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={90} className="lg:col-span-2">
          <div className="bento-card h-full">
            <p className="card-label mb-4 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-fg-3" aria-hidden />
              Education
            </p>
            <div className="space-y-5">
              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="border-b border-line pb-4 last:border-none last:pb-0">
                  <p className="font-display text-[15px] font-medium text-fg">{edu.institution}</p>
                  <p className="mt-1 text-sm">{edu.degree}</p>
                  <p className="mt-1.5 flex items-center gap-3 text-xs text-fg-3">
                    <span className="font-mono tabular-nums">{edu.period}</span>
                    <span className="tabular-nums text-fg-2">{edu.result}</span>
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
        <div className="bento-card">
          <h2 className="max-w-xl text-4xl leading-[1.02] sm:text-5xl">
            Let’s secure the next <span className="text-accent">environment</span> together.
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed">
            SIEM deployments, SOC build-outs, detection tuning. If it involves logs and
            adversaries, it is my home ground.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary">
              <Mail className="h-4 w-4" aria-hidden />
              {PERSONAL_INFO.email}
            </a>
            <a href={`tel:${PERSONAL_INFO.mobile}`} className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden />
              {PERSONAL_INFO.mobile}
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="btn-outline">
              <Linkedin className="h-4 w-4" aria-hidden />
              LinkedIn
            </a>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="btn-outline">
              <Github className="h-4 w-4" aria-hidden />
              GitHub
            </a>
          </div>
        </div>
      </Reveal>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 text-xs text-fg-3">
        <p>
          © {new Date().getFullYear()} {PERSONAL_INFO.shortName}, {PERSONAL_INFO.title}
        </p>
        <p className="credits">Splunk · IBM QRadar · SOAR · Threat Hunting</p>
      </footer>
    </section>
  );
}
