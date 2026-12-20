import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    description: "Core programming languages used across web, systems, and ML projects.",
    skills: [
      {
        name: "Python",
        projects: [
          "Multi-Agent Research System",
          "Computer Vision Object Recognition",
          "Geospatial Dashboard Chatbot",
          "Audio Enhancement API",
          "P2P Network Simulation",
        ],
      },
      {
        name: "Rust",
        projects: ["Budget Tracker App"],
      },
      {
        name: "TypeScript",
        projects: ["OmniArchive", "Reading Huddle", "Geospatial Dashboard Chatbot"],
      },
      {
        name: "JavaScript",
        projects: ["OmniArchive", "Reading Huddle", "Geospatial Dashboard Chatbot"],
      },
      {
        name: "Java",
        projects: ["OmniArchive", "Reading Huddle"],
      },
      {
        name: "C++",
        projects: ["Simple Animal Guessing Game", "Animal Registry System"],
      },
      {
        name: "SQL",
        projects: ["Reading Huddle", "Budget Tracker App", "Multi-Agent Research System"],
      },
      { name: "Go" },
      { name: "Bash" },
    ],
  },
  {
    id: "frontend-web",
    title: "Frontend & Full-Stack",
    description: "Modern React/Next.js ecosystem and full-stack data layer tooling.",
    skills: [
      { name: "Next.js", projects: ["OmniArchive", "Reading Huddle"] },
      { name: "React", projects: ["OmniArchive", "Reading Huddle"] },
      { name: "Tailwind CSS", projects: ["OmniArchive", "Reading Huddle"] },
      { name: "Node.js", projects: ["OmniArchive", "Reading Huddle"] },
      { name: "Prisma ORM", projects: ["Reading Huddle"] },
      { name: "PostgreSQL", projects: ["Reading Huddle", "Multi-Agent Research System"] },
      { name: "SQLite / rusqlite", projects: ["Budget Tracker App", "Multi-Agent Research System"] },
      { name: "egui (Rust Desktop UI)", projects: ["Budget Tracker App"] },
    ],
  },
  {
    id: "backend-systems",
    title: "Backend & Systems",
    description: "APIs, distributed protocols, networking, and Linux environments.",
    skills: [
      { name: "REST APIs / FastAPI", projects: ["Audio Enhancement API"] },
      { name: "Distributed Systems", projects: ["P2P Network Simulation"] },
      { name: "TCP/IP Networking", projects: ["P2P Network Simulation"] },
      { name: "Peer-to-Peer Networking", projects: ["P2P Network Simulation"] },
      { name: "Embedded Linux", projects: ["Computer Vision Object Recognition"] },
      { name: "Linux / UNIX" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Computer vision, multimodal LLMs, speech processing, and cloud ML.",
    skills: [
      { name: "LangGraph & Multi-Agent Systems", projects: ["Multi-Agent Research System"] },
      { name: "OpenAI API & Pydantic Structured Outputs", projects: ["Multi-Agent Research System"] },
      { name: "AWS Bedrock", projects: ["Geospatial Dashboard Chatbot"] },
      { name: "AWS SageMaker", projects: ["Geospatial Dashboard Chatbot"] },
      { name: "Vision-Language Models (VLMs)", projects: ["Geospatial Dashboard Chatbot"] },
      { name: "YOLOv8 / Computer Vision", projects: ["Computer Vision Object Recognition"] },
      { name: "Convolutional Neural Networks (CNNs)", projects: ["Computer Vision Object Recognition"] },
      { name: "Speech Enhancement (MetricGAN+)", projects: ["Audio Enhancement API"] },
    ],
  },
  {
    id: "cloud-infra",
    title: "Cloud & Infrastructure",
    description: "Cloud services, containerization, and continuous delivery tooling.",
    skills: [
      { name: "AWS", projects: ["Geospatial Dashboard Chatbot"] },
      { name: "Docker", projects: ["OmniArchive"] },
      { name: "CI/CD & GitHub Actions", projects: ["OmniArchive"] },
      { name: "Jenkins", projects: ["OmniArchive"] },
      { name: "IAM" },
      { name: "Vercel", projects: ["OmniArchive"] },
      { name: "Git & Jira" },
    ],
  },
  {
    id: "testing-ops",
    title: "Testing & Reliability",
    description: "Quality assurance, diagnostics, and production readiness practices.",
    skills: [
      { name: "Pytest", projects: ["Multi-Agent Research System"] },
      { name: "Debugging & Root-Cause Analysis" },
      { name: "Performance Profiling" },
      { name: "JUnit" },
      { name: "Structured Logging" },
      { name: "Incident Response" },
    ],
  },
];
