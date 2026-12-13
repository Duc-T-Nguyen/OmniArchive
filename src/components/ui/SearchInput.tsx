"use client";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  resultCount?: number;
  resultLabel?: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  ariaLabel = "Search",
  resultCount,
  resultLabel,
}: SearchInputProps) {
  return (
    <div className="relative flex flex-1 items-center rounded-xl border border-line bg-surface px-3.5 py-2.5 shadow-xs transition-all focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
      <svg
        className="mr-2.5 h-4 w-4 shrink-0 text-ink-muted"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />

      {typeof resultCount === "number" && (
        <span className="ml-2 hidden shrink-0 rounded-md bg-subtle px-2 py-0.5 font-mono text-xs text-ink-muted sm:inline-block">
          {resultCount} {resultLabel ?? (resultCount === 1 ? "result" : "results")}
        </span>
      )}

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="ml-2 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-subtle text-ink-muted transition-colors hover:bg-hover hover:text-ink cursor-pointer"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
