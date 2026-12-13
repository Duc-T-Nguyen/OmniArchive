import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <HeroSection />

      {/* Featured Projects Preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Portfolio Highlights
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Featured Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            View all {projects.length} projects →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Technical Capabilities Snapshot */}
      <section className="border-y border-line bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                Technical Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Skills &amp; Engineering Domains
              </h2>
            </div>

            <Link
              href="/skills"
              className="text-sm font-medium text-accent transition-opacity hover:opacity-80"
            >
              Explore full skills matrix →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category) => (
              <div key={category.id} className="surface-card rounded-2xl p-5">
                <h3 className="text-base font-semibold text-ink">{category.title}</h3>
                <p className="mt-1 text-xs text-ink-muted">{category.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {category.skills.slice(0, 5).map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-md bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                    >
                      {skill.name}
                    </span>
                  ))}
                  {category.skills.length > 5 && (
                    <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">
                      +{category.skills.length - 5} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume & Contact CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="surface-card flex flex-col items-start justify-between gap-6 rounded-2xl p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Next Steps
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">
              Looking for a Software Engineer?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Review my interactive, print-ready resume or reach out directly to discuss
              engineering opportunities and collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/resume"
              className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
            >
              Open Resume
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-line-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
