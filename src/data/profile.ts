import type { Profile } from "@/types/portfolio";

export const profile: Profile = {
  name: "Duc Nguyen",
  brand: "OmniArchive",
  headline: "Software Engineer — Full-Stack, AI/ML & Cloud Systems",
  roles: [
    "Full-Stack Software Engineer",
    "AI & Machine Learning Developer",
    "Cloud & Distributed Systems Builder",
    "Next.js & TypeScript Engineer",
  ],
  location: "Dallas County, TX",
  availability: "Open to Software Engineering opportunities",
  email: "ductrungnguyen20034@gmail.com",
  github: "https://github.com/Duc-T-Nguyen",
  linkedin: "https://www.linkedin.com/in/duc-nguyen2003/",
  shortBio:
    "Dallas County-based software engineer building full-stack web applications, machine learning pipelines, and reliable cloud-backed systems.",
  aboutParagraphs: [
    "I am a Dallas County-based software engineer with experience spanning full-stack web development, applied machine learning, computer vision, and cloud infrastructure. OmniArchive serves as both my living engineering portfolio and interactive resume.",
    "I enjoy designing clean architectures from end to end—pairing modern TypeScript and Next.js frontends with well-modeled PostgreSQL/Prisma backends, FastAPI inference services, and containerized deployment workflows.",
    "Whether optimizing object recognition models for edge hardware, implementing peer-to-peer networking protocols, or building collaborative web apps, I focus on maintainability, developer experience, and measurable impact.",
  ],
  focusAreas: [
    {
      title: "Full-Stack Web Engineering",
      description:
        "Type-safe web applications with Next.js, React, TypeScript, Tailwind CSS, Prisma, and PostgreSQL.",
    },
    {
      title: "Applied AI & Machine Learning",
      description:
        "Computer vision (YOLOv8), vision-language models (Claude Haiku, Qwen3-VL), speech enhancement, and AWS Bedrock/SageMaker.",
    },
    {
      title: "Systems & Networking",
      description:
        "Distributed peer-to-peer protocols, TCP/IP networking, REST APIs, Linux/UNIX, and embedded Jetson deployments.",
    },
    {
      title: "Cloud & DevOps",
      description:
        "Containerized workflows with Docker, CI/CD automation via GitHub Actions and Jenkins, and AWS cloud management.",
    },
  ],
};
