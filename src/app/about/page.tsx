import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${profile.name}, software engineer specializing in full-stack development, AI/ML, and cloud systems.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader
        eyebrow="About"
        title={`About ${profile.name}`}
        description="Background, engineering focus areas, and the philosophy behind my work."
        actions={
          <Link
            href="/resume"
            className="rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
          >
            View Resume
          </Link>
        }
      />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Bio Narrative */}
        <div className="space-y-6">
          <div className="surface-card space-y-4 rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-ink">Background</h2>
            {profile.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-ink-secondary sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {profile.focusAreas.map((area) => (
              <div key={area.title} className="surface-card rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-ink">{area.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Sidebar */}
        <aside className="space-y-6">
          <div className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Quick Facts
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="border-b border-line pb-3">
                <dt className="font-mono text-xs text-ink-muted">Location</dt>
                <dd className="mt-1 font-medium text-ink">{profile.location}</dd>
              </div>
              <div className="border-b border-line pb-3">
                <dt className="font-mono text-xs text-ink-muted">Status</dt>
                <dd className="mt-1 font-medium text-ink">{profile.availability}</dd>
              </div>
              <div className="border-b border-line pb-3">
                <dt className="font-mono text-xs text-ink-muted">Primary Languages</dt>
                <dd className="mt-1 font-medium text-ink">
                  Python, TypeScript, Java, C++
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-muted">Links</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-line bg-subtle px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-line bg-subtle px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                  >
                    LinkedIn ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <h2 className="text-base font-semibold text-ink">Explore More</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              Dive into my project repositories or browse my technical skills grouped by
              engineering domain.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/projects"
                className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
              >
                Projects
              </Link>
              <Link
                href="/skills"
                className="rounded-xl border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Skills Matrix
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
