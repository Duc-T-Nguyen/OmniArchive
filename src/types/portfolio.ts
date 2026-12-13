export type ProjectCategory =
  | "AI & ML"
  | "Full-Stack"
  | "Systems & Networking"
  | "CLI & Algorithms";

export interface Project {
  id: number;
  slug: string;
  name: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  github?: string;
  live?: string | null;
  featured?: boolean;
}

export interface Skill {
  name: string;
  projects?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export interface Profile {
  name: string;
  brand: string;
  headline: string;
  roles: string[];
  location: string;
  availability: string;
  email: string;
  github: string;
  linkedin: string;
  shortBio: string;
  aboutParagraphs: string[];
  focusAreas: {
    title: string;
    description: string;
  }[];
}

export interface ResumeProjectItem {
  name: string;
  role: string;
  techStack: string[];
  github?: string;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  details: string[];
}

export interface ResumeData {
  summary: string;
  education: EducationItem[];
  selectedProjects: ResumeProjectItem[];
  technicalSkills: {
    group: string;
    items: string[];
  }[];
}
