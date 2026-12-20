import type { ResumeData } from "@/types/portfolio";

export const resumeData: ResumeData = {
  summary:
    "Software Engineer specializing in full-stack web applications, applied machine learning, and cloud infrastructure. Experienced in delivering production-ready TypeScript/Next.js applications, Python/FastAPI ML services, distributed networking systems, and containerized CI/CD workflows.",
  education: [
    {
      institution: "The University of Texas at Dallas",
      degree: "B.S. in Computer Science / Software Engineering",
      period: "UT Dallas EPICS Contributor",
      details: [
        "Collaborated within UT Dallas EPICS (Engineering Projects in Community Service) on the Reading Huddle full-stack platform.",
        "Coursework & project focus in Algorithms, Data Structures, Computer Networks, Machine Learning, and Software Engineering.",
      ],
    },
  ],
  selectedProjects: [
    {
      name: "Budget Tracker App",
      role: "Rust Desktop Engineer",
      techStack: ["Rust", "egui", "eframe", "rusqlite (SQLite)", "Serde"],
      github: "https://github.com/Duc-T-Nguyen/budgetapp",
      bullets: [
        "Built a native desktop budget tracker structured as a multi-crate Rust Cargo workspace separating core domain logic (budget_core) from the egui UI (budget_desktop).",
        "Implemented category-level income/expense tracking, monthly overspending alerts, annual savings-rate reporting, and local SQLite/JSON persistence.",
      ],
    },
    {
      name: "Multi-Agent Research System",
      role: "AI Systems Engineer",
      techStack: ["Python", "LangGraph", "OpenAI API", "Pydantic", "SQLite", "PostgreSQL", "Pytest"],
      github: "https://github.com/Duc-T-Nguyen/multi-agent-research-tool",
      bullets: [
        "Engineered a stateful multi-agent workflow coordinating Planner, parallel Searcher workers, fan-in Summarizer, Critic with deterministic citation checks, and a Human-in-the-Loop approval gate.",
        "Added durable SQLite/PostgreSQL checkpointing for pause/resume execution and verified reducers and split routing logic with pytest.",
      ],
    },
    {
      name: "Geospatial Dashboard Chatbot",
      role: "Full-Stack & AI/ML Engineer",
      techStack: ["TypeScript", "Python", "AWS Bedrock", "SageMaker", "Claude Haiku", "Qwen3-VL"],
      github: "https://github.com/kevalshah2005/Aerial-Damage-Analysis-VLM",
      bullets: [
        "Integrated Vision-Language Models (Claude Haiku and Qwen3-VL) into an interactive geospatial dashboard for aerial damage and environmental analysis.",
        "Built conversational querying workflows backed by AWS Bedrock and SageMaker to surface structured insights from visual data.",
      ],
    },
    {
      name: "Computer Vision Object Recognition",
      role: "ML & Embedded Systems Developer",
      techStack: ["Python", "YOLOv8", "NVIDIA Jetson", "Embedded Linux"],
      github:
        "https://github.com/Duc-T-Nguyen/Computer-Vision-Object-Recognition/tree/one_pass_model",
      bullets: [
        "Engineered a real-time, one-pass object detection pipeline using YOLOv8 for computer vision workloads.",
        "Deployed and tuned inference performance on resource-constrained NVIDIA Jetson embedded Linux hardware.",
      ],
    },
    {
      name: "Reading Huddle (UT Dallas EPICS)",
      role: "Full-Stack Developer",
      techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
      github: "https://github.com/UTDallasEPICS/Reading-MLK-Project",
      bullets: [
        "Developed a collaborative virtual reading group web application supporting group creation, book recommendations, and real-time literature discussions.",
        "Designed relational database schemas with Prisma ORM and PostgreSQL for reliable, type-safe data access.",
      ],
    },
    {
      name: "Audio Enhancement API",
      role: "Backend & ML Developer",
      techStack: ["Python", "FastAPI", "Wiener Filter", "MetricGAN+", "REST APIs"],
      github: "https://github.com/Duc-T-Nguyen/speech-enhancement",
      bullets: [
        "Built a lightweight FastAPI speech denoising service supporting both classical Wiener filtering and learned MetricGAN+ inference.",
      ],
    },
    {
      name: "P2P Network Simulation",
      role: "Systems & Networking Developer",
      techStack: ["Python", "TCP/IP", "BitTorrent Protocol", "Distributed Systems"],
      github: "https://github.com/Duc-T-Nguyen/P2P-Network-Project",
      bullets: [
        "Implemented a BitTorrent-inspired peer-to-peer file sharing system including a tracker server, torrent metadata generator, and concurrent seeding/downloading peers.",
      ],
    },
  ],
  technicalSkills: [
    {
      group: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "SQL", "Go", "Rust", "Bash"],
    },
    {
      group: "Web & Databases",
      items: ["Next.js", "React", "Node.js", "Tailwind CSS", "Prisma", "PostgreSQL", "SQLite", "FastAPI", "REST APIs", "egui"],
    },
    {
      group: "AI / Machine Learning",
      items: ["LangGraph", "OpenAI API", "Pydantic", "YOLOv8", "VLMs (Claude Haiku, Qwen3-VL)", "CNNs", "MetricGAN+", "AWS Bedrock", "AWS SageMaker"],
    },
    {
      group: "Cloud, Systems & DevOps",
      items: ["AWS", "Docker", "CI/CD", "GitHub Actions", "Jenkins", "Linux/UNIX", "Embedded Linux", "TCP/IP", "Git"],
    },
  ],
};
