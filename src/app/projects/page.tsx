import { Suspense } from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: `Software engineering portfolio and projects built by ${profile.name}.`,
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader
        eyebrow="Portfolio"
        title="Engineering Projects"
        description="Search and filter across full-stack applications, machine learning pipelines, distributed systems, and C++ utilities."
        actions={
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            GitHub Profile ↗
          </a>
        }
      />

      <Suspense
        fallback={
          <div className="surface-card rounded-2xl p-8 text-sm text-ink-muted">
            Loading projects...
          </div>
        }
      >
        <ProjectsExplorer />
      </Suspense>
    </div>
  );
}
