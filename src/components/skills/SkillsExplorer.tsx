"use client";

import { useMemo, useState } from "react";
import SearchInput from "@/components/ui/SearchInput";
import SkillCategoryCard from "./SkillCategoryCard";
import { skillCategories } from "@/data/skills";

export default function SkillsExplorer() {
  const [query, setQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();

    return skillCategories
      .filter((cat) => selectedCategoryId === "all" || cat.id === selectedCategoryId)
      .map((cat) => {
        if (!q || cat.title.toLowerCase().includes(q)) {
          return cat;
        }
        return {
          ...cat,
          skills: cat.skills.filter(
            (skill) =>
              skill.name.toLowerCase().includes(q) ||
              (skill.projects ?? []).some((project) =>
                project.toLowerCase().includes(q)
              )
          ),
        };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [query, selectedCategoryId]);

  const totalSkills = filteredCategories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  const hasFilters = query.trim() !== "" || selectedCategoryId !== "all";

  function resetFilters() {
    setQuery("");
    setSelectedCategoryId("all");
  }

  return (
    <div className="space-y-6">
      {/* Search & Category Filter Toolbar */}
      <div className="space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search skills, domains, or linked projects..."
          ariaLabel="Search skills"
          resultCount={totalSkills}
          resultLabel={totalSkills === 1 ? "skill" : "skills"}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === "all"}
              onClick={() => setSelectedCategoryId("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategoryId === "all"
                  ? "bg-accent text-accent-contrast"
                  : "bg-subtle text-ink-secondary hover:bg-hover hover:text-ink"
              }`}
            >
              All Domains
            </button>

            {skillCategories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-accent text-accent-contrast"
                      : "bg-subtle text-ink-secondary hover:bg-hover hover:text-ink"
                  }`}
                >
                  {cat.title}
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
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Category Grid */}
      {filteredCategories.length === 0 ? (
        <div className="surface-card rounded-2xl p-12 text-center">
          <p className="text-base font-medium text-ink">No matching skills found</p>
          <p className="mt-1 text-sm text-ink-muted">
            No skills or linked projects match &ldquo;{query}&rdquo;.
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
          {filteredCategories.map((category) => (
            <SkillCategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  );
}
