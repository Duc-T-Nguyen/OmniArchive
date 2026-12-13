import Link from "next/link";
import type { SkillCategory } from "@/types/portfolio";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

export default function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  return (
    <section className="surface-card flex flex-col rounded-2xl p-6">
      <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {category.title}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">{category.description}</p>
        </div>
        <span className="shrink-0 rounded-full bg-subtle px-2.5 py-0.5 font-mono text-xs font-medium text-ink-secondary">
          {category.skills.length}
        </span>
      </div>

      <ul className="mt-5 space-y-4">
        {category.skills.map((skill) => (
          <li key={skill.name} className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-sm font-medium text-ink">{skill.name}</span>
            </div>

            {skill.projects && skill.projects.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pl-3.5">
                {skill.projects.map((projectName) => (
                  <Link
                    key={projectName}
                    href={`/projects?search=${encodeURIComponent(projectName)}`}
                    className="rounded-md border border-line bg-subtle/70 px-2 py-0.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                  >
                    {projectName}
                  </Link>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
