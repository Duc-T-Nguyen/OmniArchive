export type Project = {
  id: number;
  name: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string | null;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Computer Vision Object Recognition Project",
    description:
      "A project focused on implementing object recognition algorithms in computer vision applications.",
    tags: ["Python", "Yolov8", "Jetson", "Computer Vision"],
    github:
      "https://github.com/Duc-T-Nguyen/Computer-Vision-Object-Recognition/tree/one_pass_model",
    live: null,
    featured: true,
  },
  {
    id: 2,
    name: "P2P Network Simulation",
    description:
      "This P2P project implements a simple BitTorrent like peer-to-peer file sharing client. The project is designed to allow distributed file sharing, including a tracker server, torrent file creation method, and peer clients that are able to both seed and download files.",
    tags: ["Python", "BitTorrent Protocol", "Networking"],
    github: "https://github.com/Duc-T-Nguyen/P2P-Network-Project",
    live: null,
    featured: false,
  },
  {
    id: 3,
    name: "Geospatial Dashboard Chatbot",
    description:
      "A chatbot integrated into a geospatial dashboard for analyzing and visualizing environmental data.",
    tags: ["TypeScript", "JavaScript", "CSS", "Python", "Claude Haiku", "Qwen3-VL"],
    github: "https://github.com/kevalshah2005/Aerial-Damage-Analysis-VLM",
    live: null,
    featured: false,
  },
  {
    id: 4,
    name: "Simple Animal Guessing Game",
    description:
      "A simple game where players guess the type of animal based on a series of clues.",
    tags: ["C++", "Game", "Tree"],
    github: "https://github.com/Duc-T-Nguyen/Animal-Guessing-Game",
    live: null,
    featured: false,
  },
  {
    id: 5,
    name: "Animal Registry System",
    description:
      "A command-line application for managing a registry of cats and dogs, allowing users to add, view, and search for animals in the system.",
    tags: ["C++", "Database", "CLI"],
    github: "https://github.com/Duc-T-Nguyen/Animal-Registry-for-Cats-and-Dogs",
    live: null,
    featured: false,
  },
  {
    id: 6,
    name: "Reading Huddle",
    description:
      "A web application that allows users to create and join virtual reading groups, share book recommendations, and discuss literature in real-time.",
    tags: ["TypeScript", "Next.js", "Web Development", "Tailwind CSS", "Prisma", "PostgreSQL"],
    github: "https://github.com/UTDallasEPICS/Reading-MLK-Project",
    live: null,
    featured: false,
  },
  {
    id: 7,
    name: "Audio Enhancement API",
    description:
      "A lightweight speech enhancement toolkit with a FastAPI endpoint that can denoise audio using either a classical Wiener filter or a learned MetricGAN model.",
    tags: ["Python", " Wiener filter", "Metricgan+", "Audio Enhancement"],
    github: "https://github.com/Duc-T-Nguyen/speech-enhancement",
    live: null,
    featured: false,
  },
  {
    id: 8,
    name: "OmniArchive",
    description: "A comprehensive archive of my projects and experiences.",
    tags: ["TypeScript", "Next.js", "Web Development", "Tailwind CSS"],
    github: "https://github.com/Duc-T-Nguyen/OmniArchive",
    live: "https://omniarchive.vercel.app",
    featured: false,
  },
];

export const projectTags = Array.from(new Set(projects.flatMap((project) => project.tags))).sort();