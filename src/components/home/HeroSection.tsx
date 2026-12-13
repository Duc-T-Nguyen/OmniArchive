"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 text-xs font-medium text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{profile.availability}</span>
            <span className="text-ink-muted">·</span>
            <span className="text-ink-secondary">{profile.location}</span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-accent">{profile.name}</span>.
          </h1>

          {/* Rotating Role */}
          <p className="mt-4 font-mono text-lg font-medium text-ink-secondary sm:text-xl">
            {profile.roles[roleIndex]}
          </p>

          {/* Summary */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {profile.shortBio}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
            >
              Explore Projects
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              View Resume
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Quick Overview Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-line pt-8 sm:grid-cols-4">
          {[
            { label: "Focus", value: "Full-Stack & AI/ML" },
            { label: "Primary Stack", value: "TypeScript · Python" },
            { label: "Cloud & Infra", value: "AWS · Docker · CI/CD" },
            { label: "Location", value: profile.location },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {stat.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
