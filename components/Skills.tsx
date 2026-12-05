"use client";

import { useMemo, useState } from "react";
import SkillCategoryCard from "./skills/SkillCategoryCard";
import { skillCategories } from "./skills/skill-data";

export default function Skills() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const q = query.trim().toLowerCase();

  const visible = useMemo(() => {
    return skillCategories
      .map((cat) => {
        // Matching the category name shows the whole category
        if (!q || cat.title.toLowerCase().includes(q)) return cat;
        return {
          ...cat,
          skills: cat.skills.filter(
            (s) =>
              s.name.toLowerCase().includes(q) ||
              (s.projects ?? []).some((p) => p.toLowerCase().includes(q))
          ),
        };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [q]);

  const total = visible.reduce((n, c) => n + c.skills.length, 0);

  return (
    <section
      id="skills"
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "6rem 2rem",
        scrollMarginTop: "4.5rem",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          color: "var(--accent-primary)",
          letterSpacing: "0.1em",
          marginBottom: "0.75rem",
        }}
      >
        {"Skills and Tools"}
      </p>

      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          letterSpacing: "-0.02em",
          marginBottom: "2rem",
        }}
      >
        Skills &amp; Tools
      </h2>

      {/* Search */}
      <div style={{ marginBottom: "0.75rem", maxWidth: "520px" }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search skills, categories, or projects..."
          aria-label="Search skills"
          style={{
            width: "100%",
            boxSizing: "border-box",
            fontFamily: "var(--font-mono)",
            fontSize: "0.85rem",
            padding: "0.75rem 1rem",
            background: "transparent",
            color: "inherit",
            border: `1px solid ${focused ? "var(--accent-primary)" : "var(--border)"}`,
            borderRadius: "4px",
            outline: "none",
            transition: "border-color 0.2s",
          }}
        />
      </div>

      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--text-muted)",
          marginBottom: "2rem",
        }}
      >
        {total} {total === 1 ? "skill" : "skills"} shown
      </p>

      {/* Category cards */}
      {visible.length === 0 ? (
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.9rem",
            color: "var(--text-muted)",
          }}
        >
          {`No skills match "${query}".`}
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {visible.map((category) => (
            <SkillCategoryCard key={category.title} category={category} />
          ))}
        </div>
      )}
    </section>
  );
}