import type { SkillCategory } from "./skill-data";

export default function SkillCategoryCard({ category }: { category: SkillCategory }) {
  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: "8px",
        padding: "1.5rem",
        background: "rgba(255, 255, 255, 0.02)",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "1.1rem",
          color: "var(--accent-primary)",
          marginBottom: "1.25rem",
        }}
      >
        {category.title}
      </h3>

      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "column",
          gap: "0.9rem",
        }}
      >
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
              {skill.name}
            </span>

            {skill.projects && skill.projects.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.4rem",
                  marginTop: "0.4rem",
                }}
              >
                {skill.projects.map((project) => (
                  <a
                    key={project}
                    href="#projects"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      color: "var(--text-muted)",
                      textDecoration: "none",
                      border: "1px solid var(--border)",
                      borderRadius: "4px",
                      padding: "2px 8px",
                      transition: "color 0.2s, background 0.2s",
                    }}
                    onMouseEnter={(event) => {
                      event.currentTarget.style.color = "var(--accent-primary)";
                      event.currentTarget.style.background = "var(--accent-glow)";
                    }}
                    onMouseLeave={(event) => {
                      event.currentTarget.style.color = "var(--text-muted)";
                      event.currentTarget.style.background = "transparent";
                    }}
                  >
                    {project}
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}