"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export default function ContactCards() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard is unavailable
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {/* Email Card */}
      <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Direct Email
          </p>
          <h2 className="mt-2 text-lg font-semibold text-ink">Send a Message</h2>
          <p className="mt-2 break-all font-mono text-xs text-ink-secondary">
            {profile.email}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
          >
            Compose Email
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center justify-center rounded-xl border border-line bg-subtle px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-hover hover:text-ink cursor-pointer"
          >
            {copied ? "Copied!" : "Copy Address"}
          </button>
        </div>
      </div>

      {/* LinkedIn Card */}
      <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Professional Network
          </p>
          <h2 className="mt-2 text-lg font-semibold text-ink">LinkedIn</h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Connect for software engineering roles, collaboration, or technical discussions.
          </p>
        </div>

        <div className="mt-6">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            View LinkedIn Profile ↗
          </a>
        </div>
      </div>

      {/* GitHub Card */}
      <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Open Source &amp; Code
          </p>
          <h2 className="mt-2 text-lg font-semibold text-ink">GitHub</h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Browse repositories, commit history, and active engineering experiments.
          </p>
        </div>

        <div className="mt-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            View GitHub Profile ↗
          </a>
        </div>
      </div>
    </div>
  );
}
