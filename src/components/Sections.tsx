import {
  Mail,
  Phone,
  Linkedin,
  Github,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";
import {
  PERSONAL_INFO,
  EXPERIENCE,
  PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
} from "../constants";
import { Reveal, SectionHeading } from "./CyberComponents";

/* Below-fold sections in the Vesper system: open stage, hairline rows,
   oversized numerals. Split into their own chunk and lazy-loaded from
   App.tsx so the hero paints first. */

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading
        scene="02"
        title="Experience"
        blurb="Three stops. One direction: from raw data to banking SOCs that catch real attacks."
      />
      <div>
        {EXPERIENCE.map((job, i) => (
          <Reveal key={job.company} delay={i * 60}>
            <article className="vesper-row grid gap-5 lg:grid-cols-4">
              <div>
                <p className="font-mono text-xs tabular-nums text-fg-3">{job.period}</p>
                <p className="micro-labels mt-3">[ {String(i + 1).padStart(2, "0")} ]</p>
              </div>
              <div className="lg:col-span-3">
                <h3 className="text-3xl leading-tight sm:text-4xl">{job.role}</h3>
                <p className="mt-2 text-sm font-medium text-fg-2">{job.company}</p>
                <ul className="mt-6 grid gap-x-10 gap-y-3 text-sm leading-relaxed md:grid-cols-2">
                  {job.highlights.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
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
        scene="03"
        title="Projects"
        blurb="Banking SIEM programs, start to finish. Architecture, onboarding, detection content, numbers that moved."
      />
      <div>
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} delay={i * 60}>
            <article className="vesper-row grid gap-5 lg:grid-cols-4">
              <div className="flex items-start justify-between gap-4 lg:block">
                <span className="ghost-index text-7xl sm:text-8xl" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-mono text-xs tabular-nums text-fg-3 lg:mt-4">{project.period}</p>
              </div>
              <div className="lg:col-span-3">
                <h3 className="max-w-2xl text-3xl leading-tight sm:text-4xl">{project.title}</h3>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{project.description}</p>

                {"impact" in project && project.impact ? (
                  <div className="mt-7 grid grid-cols-3 gap-5">
                    {project.impact.map((line) => {
                      const match = line.match(/(\d+%)/);
                      const value = match ? match[1] : "";
                      const label = line.replace(/by \d+%/, "").replace(/\s+/g, " ").trim();
                      return (
                        <div key={line} className="impact-cell">
                          <p className="font-display text-3xl font-medium tabular-nums text-fg sm:text-4xl">
                            {value}
                          </p>
                          <p className="mt-1.5 text-xs leading-snug text-fg-3">{label}</p>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {"tools" in project && project.tools ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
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
      <SectionHeading
        scene="04"
        title="Certifications"
        blurb="Paper that backs the practice. Splunk and ISC² at the top, where the work is."
      />
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
        <Reveal className="lg:col-span-3">
          <p className="micro-labels mb-2">[ Certifications · {CERTIFICATIONS.length} ]</p>
          <div className="grid gap-x-10 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <p key={cert} className="cert-row">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-fg-3" aria-hidden />
                <span className="font-medium text-fg">{cert}</span>
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={90} className="lg:col-span-2">
          <p className="micro-labels mb-2">[ Education ]</p>
          <div>
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="vesper-row">
                <p className="font-display text-lg font-medium leading-snug text-fg">{edu.institution}</p>
                <p className="mt-1 text-sm">{edu.degree}</p>
                <p className="mt-2 flex items-center gap-4 text-xs text-fg-3">
                  <span className="font-mono tabular-nums">{edu.period}</span>
                  <span className="tabular-nums text-fg-2">{edu.result}</span>
                </p>
              </div>
            ))}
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
        <p className="scene-eyebrow mb-4">
          [ <span className="scene-no">05</span> — Contact ]
        </p>
        <h2 className="max-w-3xl text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
          The next environment is already logging.{" "}
          <span className="text-accent">Make sure someone is watching.</span>
        </h2>
        <div className="mt-8 grid items-end gap-6 border-t border-line pt-6 lg:grid-cols-5">
          <p className="max-w-md text-[15px] leading-relaxed text-fg-2 lg:col-span-3">
            SIEM deployments. SOC build-outs. Detection tuning. If it produces logs, it can be
            watched. If it can be watched, it can be defended.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-2 lg:justify-end">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary">
              <Mail className="h-4 w-4" aria-hidden />
              Send request
            </a>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-outline">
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
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="btn-outline">
            <Github className="h-4 w-4" aria-hidden />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </Reveal>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-xs text-fg-3">
        <p>
          © {new Date().getFullYear()} {PERSONAL_INFO.shortName}, {PERSONAL_INFO.title}
        </p>
        <p className="credits">Splunk · IBM QRadar · SOAR · Threat Hunting</p>
      </footer>
    </section>
  );
}
