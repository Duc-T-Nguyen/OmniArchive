"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import SearchInput from "@/components/ui/SearchInput";
import ProjectCard from "./ProjectCard";
import { projectCategories, projects, projectTags } from "@/data/projects";
import type { ProjectCategory } from "@/types/portfolio";

export default function ProjectsExplorer() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("search") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [activeTags, setActiveTags] = useState<Set<string>>(new Set());
  const [showTagPanel, setShowTagPanel] = useState(false);

  function toggleTag(tag: string) {
    setActiveTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) {
        next.delete(tag);
      } else {
        next.add(tag);
      }
      return next;
    });
  }

  function resetFilters() {
    setQuery("");
    setSelectedCategory("All");
    setActiveTags(new Set());
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q));

      const matchesTags =
        activeTags.size === 0 ||
        [...activeTags].every((tag) => project.tags.includes(tag));

      return matchesCategory && matchesQuery && matchesTags;
    });
  }, [query, selectedCategory, activeTags]);

  const hasFilters =
    query.trim() !== "" || selectedCategory !== "All" || activeTags.size > 0;

  return (
    <div className="space-y-6">
      {/* Search & Filter Toolbar */}
      <div className="space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search projects by title, technology, or topic..."
            ariaLabel="Search projects"
            resultCount={filtered.length}
            resultLabel={filtered.length === 1 ? "project" : "projects"}
          />

          <button
            type="button"
            onClick={() => setShowTagPanel((prev) => !prev)}
            aria-expanded={showTagPanel}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
              showTagPanel || activeTags.size > 0
                ? "border-accent-border bg-accent-soft text-accent"
                : "border-line bg-subtle text-ink-secondary hover:bg-hover hover:text-ink"
            }`}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            <span>Tech Tags</span>
            {activeTags.size > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 font-mono text-[11px] font-bold text-accent-contrast">
                {activeTags.size}
              </span>
            )}
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project categories">
            {(["All", ...projectCategories] as const).map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-accent text-accent-contrast"
                      : "bg-subtle text-ink-secondary hover:bg-hover hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-accent transition-opacity hover:opacity-80 cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Collapsible Technology Tag Filter Drawer */}
        {showTagPanel && (
          <div className="border-t border-line pt-4">
            <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Filter by technology
            </p>
            <div className="flex flex-wrap gap-1.5">
              {projectTags.map((tag) => {
                const isSelected = activeTags.has(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-line bg-canvas text-ink-secondary hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card rounded-2xl p-12 text-center">
          <p className="text-base font-medium text-ink">No matching projects found</p>
          <p className="mt-1 text-sm text-ink-muted">
            Try adjusting your search query, category, or selected technology tags.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast transition-colors hover:bg-accent-hover cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              activeTags={activeTags}
              onTagClick={toggleTag}
            />
          ))}
        </div>
      )}
    </div>
  );
}
