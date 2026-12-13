import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ResumeView from "@/components/resume/ResumeView";
import PrintResumeButton from "@/components/resume/PrintResumeButton";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description: `Interactive and print-ready software engineering resume for ${profile.name}.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="no-print">
        <PageHeader
          eyebrow="Curriculum Vitae"
          title="Resume"
          description="Structured summary of technical capabilities, engineering projects, and education. Use Print / Save PDF for a clean single-document export."
          actions={<PrintResumeButton />}
        />
      </div>

      <ResumeView />
    </div>
  );
}
