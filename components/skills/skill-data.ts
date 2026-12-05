export type Skill = { name: string; projects?: string[] };
export type SkillCategory = { title: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      {
        name: "Python",
        projects: [
          "Computer Vision Object Recognition",
          "Geospatial Dashboard Chatbot",
          "Audio Enhancement API",
          "P2P Network Simulation",
        ],
      },
      { name: "Java", projects: ["OmniArchive", "Reading Huddle", "Geospatial Dashboard Chatbot"] },
      {
        name: "JavaScript",
        projects: ["OmniArchive", "Reading Huddle", "Geospatial Dashboard Chatbot"],
      },
      {
        name: "TypeScript",
        projects: ["OmniArchive", "Reading Huddle", "Geospatial Dashboard Chatbot"],
      },
      { name: "Go" },
      { name: "SQL" },
      { name: "C++", projects: ["Simple Animal Guessing Game", "Animal Registry System"] },
      { name: "Bash" },
      { name: "Rust" },
    ],
  },
  {
    title: "Back Systems",
    skills: [
      { name: "REST APIs", projects: ["Audio Enhancement API"] },
      { name: "Distributed Systems", projects: ["P2P Network Simulation"] },
      { name: "TCP/IP Networking", projects: ["P2P Network Simulation"] },
      { name: "Linux/UNIX" },
      { name: "Peer-to-Peer Networking", projects: ["P2P Network Simulation"] },
      { name: "Embedded Linux", projects: ["Computer Vision Object Recognition"] },
    ],
  },
  {
    title: "Cloud/Infrastructure",
    skills: [
      { name: "AWS", projects: ["Geospatial Dashboard Chatbot"] },
      { name: "Docker", projects: ["OmniArchive"] },
      { name: "CI/CD" },
      { name: "Jenkins" },
      { name: "IAM" },
      { name: "PostgreSQL", projects: ["Reading Huddle"] },
      { name: "Jira" },
    ],
  },
  {
    title: "AI/ML",
    skills: [
      { name: "AWS Bedrock", projects: ["Geospatial Dashboard Chatbot"] },
      { name: "AWS SageMaker", projects: ["Geospatial Dashboard Chatbot"] },
      { name: "Vision-Language Models (VLMs)", projects: ["Geospatial Dashboard Chatbot"] },
      { name: "Convolutional Neural Networks (CNNs)", projects: ["Convolutional Neural Networks"] },
    ],
  },
  {
    title: "Testing",
    skills: [
      { name: "Debugging" },
      { name: "Performance Profiling" },
      { name: "JUnit" },
      { name: "Structured Logging" },
      { name: "Incident Response" },
    ],
  },
];