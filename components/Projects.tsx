"use client";
import { useState, useMemo } from "react";
import ProjectCard from "./projects/ProjectCard";
import { projectTags, projects } from "./projects/project-data";

export default function Projects() {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
 
  function toggleTag(tag: string) {
    setActiveTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) {
        next.delete(tag);
      } else {
        next.add(tag);
      }
      return next;
    });
  }
 
  function reset() {
    setQuery("");
    setActiveTags(new Set());
  }
 
  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      const matchesTags =
        activeTags.size === 0 || [...activeTags].every((t) => p.tags.includes(t));
      return matchesQuery && matchesTags;
    });
  }, [query, activeTags]);
 
  const hasFilters = query !== "" || activeTags.size > 0;
 
  return (
    <section id="projects">
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--accent-primary)",
          letterSpacing: "0.15em",
          marginBottom: "1rem",
        }}
      >
        {"Projects"}
      </p>
 
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          letterSpacing: "-0.03em",
          marginBottom: "0.75rem",
          lineHeight: 1.1,
        }}
      >
        Things I&apos;ve{" "}
        <span style={{ color: "var(--accent-primary)" }}>built</span>
      </h2>
 
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.88rem",
          color: "var(--text-muted)",
          marginBottom: "2rem",
          maxWidth: "480px",
        }}
      >
        A selection of projects I&apos;ve worked on. Click on the link {" "}
        <a
          href="https://github.com/Duc-T-Nguyen"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--accent-primary)", textDecoration: "none" }}
        >
          GitHub ↗
        </a>
      </p>
 
      {/* ── Search bar ── */}
      <div
        style={{
          display: "flex",
          gap: "0.75rem",
          marginBottom: "1rem",
          alignItems: "center",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
            borderRadius: "6px",
            padding: "0.6rem 1rem",
          }}
        >
          <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>⌕</span>
          <input
            type="text"
            placeholder="Search projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              color: "var(--text-primary)",
            }}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                fontSize: "1rem",
                lineHeight: 1,
                padding: 0,
              }}
            >
              ×
            </button>
          )}
        </div>
 
        {/* Toggle filters button */}
        <button
          onClick={() => setShowFilters((v) => !v)}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            padding: "0.6rem 1.1rem",
            borderRadius: "6px",
            border: showFilters ? "1px solid var(--accent-primary)" : "1px solid var(--border)",
            background: showFilters ? "var(--accent-glow)" : "var(--bg-surface)",
            color: showFilters ? "var(--accent-primary)" : "var(--text-muted)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            transition: "all 0.15s",
            whiteSpace: "nowrap",
          }}
        >
          {showFilters ? "∧" : "∨"} {showFilters ? "Hide filters" : "Show filters"}
          {activeTags.size > 0 && (
            <span
              style={{
                background: "var(--accent-primary)",
                color: "var(--bg-deep)",
                borderRadius: "100px",
                fontSize: "0.6rem",
                padding: "1px 6px",
                fontWeight: 700,
              }}
            >
              {activeTags.size}
            </span>
          )}
        </button>
      </div>
 
      {/* ── Tag filter panel ── */}
      {showFilters && (
        <div
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "1rem 1.25rem",
            marginBottom: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: "var(--text-muted)",
              letterSpacing: "0.12em",
              margin: 0,
            }}
          >
            FILTER BY TAG
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {projectTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  padding: "4px 12px",
                  borderRadius: "100px",
                  border: activeTags.has(tag)
                    ? "1px solid var(--accent-primary)"
                    : "1px solid var(--border)",
                  background: activeTags.has(tag) ? "var(--accent-glow)" : "transparent",
                  color: activeTags.has(tag) ? "var(--accent-primary)" : "var(--text-muted)",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  letterSpacing: "0.03em",
                }}
              >
                {tag}
              </button>
            ))}
          </div>
 
          {hasFilters && (
            <button
              onClick={reset}
              style={{
                alignSelf: "flex-end",
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "var(--accent-secondary, #a78bfa)",
                background: "none",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.04em",
                opacity: 0.8,
              }}
            >
              Reset filters
            </button>
          )}
        </div>
      )}
 
      {/* ── Results count ── */}
      {hasFilters && (
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            marginBottom: "1.25rem",
            letterSpacing: "0.04em",
          }}
        >
          {filtered.length === 0
            ? "No projects match."
            : `${filtered.length} project${filtered.length !== 1 ? "s" : ""} found`}
        </p>
      )}
 
      {/* ── Project grid ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filtered.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            activeTags={activeTags}
            onTagClick={toggleTag}
          />
        ))}
      </div>
    </section>
  );
}