import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ContactCards from "@/components/contact/ContactCards";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} via email, LinkedIn, or GitHub.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader
        eyebrow="Contact"
        title="Let's Connect"
        description="I'm open to discussing software engineering opportunities, technical projects, and collaborations. Reach out through any channel below."
      />

      <ContactCards />

      <div className="surface-card mt-8 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Location &amp; Availability
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Based in <span className="font-medium text-ink">{profile.location}</span> ·{" "}
              {profile.availability}
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Available for opportunities
          </span>
        </div>
      </div>
    </div>
  );
}
