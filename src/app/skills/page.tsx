import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import SkillsExplorer from "@/components/skills/SkillsExplorer";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Skills",
  description: `Technical skills, languages, frameworks, and tools used by ${profile.name}.`,
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader
        eyebrow="Capabilities"
        title="Technical Skills &amp; Tools"
        description="Organized by engineering domain. Click any linked project badge to inspect the corresponding project in the portfolio."
        actions={
          <Link
            href="/projects"
            className="rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Browse Projects
          </Link>
        }
      />

      <SkillsExplorer />
    </div>
  );
}
