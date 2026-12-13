import { profile } from "@/data/profile";
import { resumeData } from "@/data/resume";

export default function ResumeView() {
  return (
    <article className="surface-card print-sheet rounded-2xl p-6 sm:p-10">
      {/* Resume Header */}
      <header className="border-b border-line pb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {profile.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-accent">{profile.headline}</p>
          </div>
          <p className="font-mono text-xs text-ink-muted">{profile.location}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-ink-secondary">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent">
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            github.com/Duc-T-Nguyen
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            linkedin.com/in/duc-nguyen2003
          </a>
        </div>
      </header>

      {/* Summary */}
      <section className="border-b border-line py-6">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          Summary
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          {resumeData.summary}
        </p>
      </section>

      {/* Technical Skills */}
      <section className="border-b border-line py-6">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          Technical Skills
        </h3>
        <div className="mt-4 space-y-2.5">
          {resumeData.technicalSkills.map((row) => (
            <div
              key={row.group}
              className="grid gap-1 text-sm sm:grid-cols-[180px_1fr] sm:gap-4"
            >
              <span className="font-semibold text-ink">{row.group}</span>
              <span className="text-ink-secondary">{row.items.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Engineering Projects */}
      <section className="border-b border-line py-6">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          Selected Engineering Projects
        </h3>
        <div className="mt-5 space-y-6">
          {resumeData.selectedProjects.map((project) => (
            <div key={project.name}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h4 className="text-base font-semibold text-ink">{project.name}</h4>
                  <span className="text-xs font-medium text-ink-muted">
                    — {project.role}
                  </span>
                </div>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-accent transition-opacity hover:opacity-80"
                  >
                    Repository ↗
                  </a>
                )}
              </div>

              <p className="mt-1 font-mono text-xs text-ink-muted">
                {project.techStack.join(" · ")}
              </p>

              <ul className="mt-2.5 space-y-1.5">
                {project.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="pt-6">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          Education
        </h3>
        <div className="mt-4 space-y-4">
          {resumeData.education.map((edu) => (
            <div key={edu.institution}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h4 className="text-base font-semibold text-ink">{edu.institution}</h4>
                <span className="font-mono text-xs text-ink-muted">
                  {edu.location} · {edu.period}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-ink-secondary">{edu.degree}</p>
              <ul className="mt-2 space-y-1.5">
                {edu.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
