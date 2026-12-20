import type { Project, ProjectCategory } from "@/types/portfolio";

export const projectCategories: ProjectCategory[] = [
  "AI & ML",
  "Full-Stack",
  "Systems & Networking",
  "Desktop & CLI",
];

export const projects: Project[] = [
  {
    id: 1,
    slug: "budget-tracker-app",
    name: "Budget Tracker App",
    category: "Desktop & CLI",
    summary: "Native Rust desktop budget tracker built with egui, SQLite, and a multi-crate Cargo workspace.",
    description:
      "A native desktop personal finance and budget tracking application built in Rust using egui/eframe, structured as a modular Cargo workspace (budget_core and budget_desktop) with local SQLite and JSON persistence.",
    highlights: [
      "Architected a multi-crate Rust workspace separating core domain logic (budget_core) from the egui desktop UI (budget_desktop).",
      "Implemented category-level income/expense tracking, monthly overspending alerts, annual savings-rate reports, and local persistence with rusqlite and Serde.",
    ],
    tags: ["Rust", "egui", "SQLite", "Serde", "Desktop App"],
    github: "https://github.com/Duc-T-Nguyen/budgetapp",
    live: null,
    featured: true,
  },
  {
    id: 2,
    slug: "multi-agent-research-system",
    name: "Multi-Agent Research System",
    category: "AI & ML",
    summary: "Stateful LangGraph + OpenAI multi-agent research workflow with HITL approval and durable checkpointing.",
    description:
      "A stateful multi-agent research pipeline coordinating a Planner, parallel Searcher workers, a fan-in Summarizer, a Critic with deterministic citation checks, and a Human-in-the-Loop (HITL) approval gate.",
    highlights: [
      "Orchestrated parallel fan-out/fan-in agent execution with LangGraph StateGraph, OpenAI structured Pydantic outputs, and split routing logic.",
      "Implemented durable SQLite (dev) and PostgreSQL (prod) checkpointing for pause/resume HITL workflows, backed by pytest unit tests.",
    ],
    tags: ["Python", "LangGraph", "OpenAI", "Pydantic", "PostgreSQL", "SQLite", "AI Agents"],
    github: "https://github.com/Duc-T-Nguyen/multi-agent-research-tool",
    live: null,
    featured: true,
  },
  {
    id: 3,
    slug: "computer-vision-object-recognition",
    name: "Computer Vision Object Recognition",
    category: "AI & ML",
    summary: "Real-time object detection pipeline optimized for NVIDIA Jetson edge hardware.",
    description:
      "Implemented and optimized real-time object recognition algorithms using YOLOv8 for computer vision applications deployed on embedded NVIDIA Jetson Linux hardware.",
    highlights: [
      "Built a one-pass inference pipeline using Python and YOLOv8 for low-latency detection.",
      "Configured and tuned model execution on embedded Linux (NVIDIA Jetson) hardware.",
    ],
    tags: ["Python", "YOLOv8", "Jetson", "Computer Vision", "Embedded Linux"],
    github:
      "https://github.com/Duc-T-Nguyen/Computer-Vision-Object-Recognition/tree/one_pass_model",
    live: null,
    featured: true,
  },
  {
    id: 4,
    slug: "geospatial-dashboard-chatbot",
    name: "Geospatial Dashboard Chatbot",
    category: "AI & ML",
    summary: "Multimodal VLM assistant integrated into a geospatial environmental analysis dashboard.",
    description:
      "A conversational assistant integrated into a geospatial dashboard for analyzing aerial imagery and visualizing environmental damage data using Vision-Language Models.",
    highlights: [
      "Integrated Claude Haiku and Qwen3-VL multimodal models for aerial imagery analysis.",
      "Built an interactive TypeScript and Python interface connected to AWS Bedrock and SageMaker.",
    ],
    tags: ["TypeScript", "Python", "AWS", "Claude Haiku", "Qwen3-VL", "VLMs"],
    github: "https://github.com/kevalshah2005/Aerial-Damage-Analysis-VLM",
    live: null,
    featured: true,
  },
  {
    id: 5,
    slug: "audio-enhancement-api",
    name: "Audio Enhancement API",
    category: "AI & ML",
    summary: "FastAPI speech denoising service supporting Wiener filtering and MetricGAN+.",
    description:
      "A lightweight speech enhancement toolkit exposing a FastAPI REST endpoint to denoise audio signals using either a classical Wiener filter or a learned MetricGAN+ model.",
    highlights: [
      "Designed a clean FastAPI endpoint supporting selectable classical and deep-learning denoisers.",
      "Compared signal quality and latency between Wiener filtering and MetricGAN+.",
    ],
    tags: ["Python", "FastAPI", "Wiener Filter", "MetricGAN+", "REST APIs"],
    github: "https://github.com/Duc-T-Nguyen/speech-enhancement",
    live: null,
    featured: false,
  },
  {
    id: 6,
    slug: "p2p-network-simulation",
    name: "P2P Network Simulation",
    category: "Systems & Networking",
    summary: "BitTorrent-style peer-to-peer file sharing client, tracker, and torrent builder.",
    description:
      "Implements a BitTorrent-inspired peer-to-peer file sharing system featuring a tracker server, torrent metadata creation, and peer clients capable of concurrent seeding and downloading.",
    highlights: [
      "Engineered tracker coordination and peer-to-peer piece exchange over TCP/IP sockets.",
      "Implemented torrent file generation and concurrent seeding/leeching peer workflows.",
    ],
    tags: ["Python", "BitTorrent Protocol", "TCP/IP", "Distributed Systems", "Networking"],
    github: "https://github.com/Duc-T-Nguyen/P2P-Network-Project",
    live: null,
    featured: false,
  },
  {
    id: 7,
    slug: "reading-huddle",
    name: "Reading Huddle",
    category: "Full-Stack",
    summary: "Collaborative virtual reading group platform built with Next.js, Prisma, and PostgreSQL.",
    description:
      "A full-stack web application developed for UTDallas EPICS allowing users to create and join virtual reading groups, share book recommendations, and discuss literature together.",
    highlights: [
      "Built type-safe full-stack workflows using Next.js, TypeScript, Tailwind CSS, and Prisma ORM.",
      "Modeled relational group, book, and discussion schemas backed by PostgreSQL.",
    ],
    tags: ["TypeScript", "Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
    github: "https://github.com/UTDallasEPICS/Reading-MLK-Project",
    live: null,
    featured: false,
  },
  {
    id: 8,
    slug: "omniarchive",
    name: "OmniArchive",
    category: "Full-Stack",
    summary: "Personal software engineering portfolio and interactive resume platform.",
    description:
      "A modular Next.js and TypeScript web application serving as a comprehensive portfolio, project explorer, technical skills matrix, and print-ready resume.",
    highlights: [
      "Architected with Next.js App Router, soft light/dark theming, and accessible client-side search.",
      "Containerized and structured following industry frontend and CI/CD conventions.",
    ],
    tags: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Docker"],
    github: "https://github.com/Duc-T-Nguyen/OmniArchive",
    live: "https://omniarchive.vercel.app",
    featured: false,
  },
  {
    id: 9,
    slug: "animal-registry-system",
    name: "Animal Registry System",
    category: "Desktop & CLI",
    summary: "C++ command-line registry for managing and querying cat and dog records.",
    description:
      "A structured command-line application written in C++ for managing a registry of cats and dogs, supporting record creation, listing, and fast lookup.",
    highlights: [
      "Designed modular object-oriented data models and search routines in C++.",
    ],
    tags: ["C++", "Database", "CLI"],
    github: "https://github.com/Duc-T-Nguyen/Animal-Registry-for-Cats-and-Dogs",
    live: null,
    featured: false,
  },
  {
    id: 10,
    slug: "simple-animal-guessing-game",
    name: "Simple Animal Guessing Game",
    category: "Desktop & CLI",
    summary: "Interactive decision-tree guessing game built in C++.",
    description:
      "An interactive C++ game leveraging binary decision trees where players identify animals through a series of adaptive yes/no clues.",
    highlights: [
      "Implemented dynamic binary decision-tree traversal and node insertion in C++.",
    ],
    tags: ["C++", "Data Structures", "Tree", "CLI"],
    github: "https://github.com/Duc-T-Nguyen/Animal-Guessing-Game",
    live: null,
    featured: false,
  },
];

export const projectTags = Array.from(
  new Set(projects.flatMap((project) => project.tags))
).sort((a, b) => a.localeCompare(b));
