import type { Project } from "./project-data";

type ProjectCardProps = {
  project: Project;
  activeTags: Set<string>;
  onTagClick: (tag: string) => void;
};

export default function ProjectCard({ project, activeTags, onTagClick }: ProjectCardProps) {
  return (
    <div
      style={{
        background: "var(--bg-surface)",
        border: project.featured
          ? "1px solid var(--border)"
          : "1px solid rgba(110, 231, 183, 0.08)",
        borderRadius: "10px",
        padding: "1.75rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        transition: "transform 0.25s, border-color 0.25s",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.transform = "translateY(-4px)";
        event.currentTarget.style.borderColor = "var(--border)";
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "translateY(0)";
        event.currentTarget.style.borderColor = project.featured
          ? "var(--border)"
          : "rgba(110, 231, 183, 0.08)";
      }}
    >
      {project.featured && (
        <span
          style={{
            position: "absolute",
            top: "1.25rem",
            right: "1.25rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "var(--accent-primary)",
            background: "var(--accent-glow)",
            padding: "2px 10px",
            borderRadius: "100px",
            border: "1px solid var(--border)",
            letterSpacing: "0.08em",
          }}
        >
          ★ featured
        </span>
      )}

      <div style={{ fontSize: "1.5rem" }}>📁</div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "1.15rem",
          color: "var(--text-primary)",
          paddingRight: project.featured ? "5rem" : "0",
        }}
      >
        {project.name}
      </h3>

      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.82rem",
          color: "var(--text-muted)",
          lineHeight: 1.8,
          flex: 1,
        }}
      >
        {project.description}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            onClick={() => onTagClick(tag)}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              padding: "2px 10px",
              border: activeTags.has(tag)
                ? "1px solid var(--accent-primary)"
                : "1px solid rgba(124, 58, 237, 0.3)",
              borderRadius: "100px",
              color: activeTags.has(tag) ? "var(--accent-primary)" : "#a78bfa",
              background: activeTags.has(tag) ? "var(--accent-glow)" : "rgba(124, 58, 237, 0.08)",
              letterSpacing: "0.04em",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              color: "var(--text-muted)",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.color = "var(--accent-primary)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.color = "var(--text-muted)";
            }}
          >
            {"<>"} Code
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              color: "var(--text-muted)",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.color = "var(--accent-primary)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.color = "var(--text-muted)";
            }}
          >
            Live
          </a>
        )}
      </div>
    </div>
  );
}