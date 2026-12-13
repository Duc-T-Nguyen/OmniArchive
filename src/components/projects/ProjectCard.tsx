"use client";

import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  activeTags?: Set<string>;
  onTagClick?: (tag: string) => void;
}

export default function ProjectCard({
  project,
  activeTags,
  onTagClick,
}: ProjectCardProps) {
  return (
    <article className="surface-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-border">
      <div>
        {/* Top Row: Category & Featured */}
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary">
            {project.category}
          </span>
          {project.featured && (
            <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
              Featured
            </span>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {project.description}
        </p>

        {/* Key Highlights */}
        {project.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer: Tags & Links */}
      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => {
            const isActive = activeTags?.has(tag) ?? false;
            const interactive = Boolean(onTagClick);

            return (
              <button
                key={tag}
                type="button"
                disabled={!interactive}
                onClick={() => onTagClick?.(tag)}
                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                  isActive
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line bg-subtle/70 text-ink-secondary"
                } ${interactive ? "cursor-pointer hover:border-accent-border hover:text-accent" : "cursor-default"}`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 border-t border-line pt-4 text-xs font-medium">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
              Source Code
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-accent transition-opacity hover:opacity-80"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
