"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, mounted, setTheme } = useTheme();

  const isLight = mounted && theme === "light";
  const isDark = !mounted || theme === "dark";

  return (
    <div
      role="group"
      aria-label="Theme mode switcher"
      className="inline-flex items-center rounded-full border border-line bg-subtle p-0.5 text-xs font-medium"
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={isLight}
        aria-label="Switch to soft light mode"
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all cursor-pointer ${
          isLight
            ? "bg-surface text-ink shadow-xs"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
        <span className="hidden sm:inline">Light</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={isDark}
        aria-label="Switch to soft dark mode"
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all cursor-pointer ${
          isDark
            ? "bg-surface text-ink shadow-xs"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
        <span className="hidden sm:inline">Dark</span>
      </button>
    </div>
  );
}
