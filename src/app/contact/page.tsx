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
        description="Feel free to reach out about technical projects, collaborations, or questions about my work through any channel below."
      />

      <ContactCards />
    </div>
  );
}
