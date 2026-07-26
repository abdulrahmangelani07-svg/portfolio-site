export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  responsibilities: string[];
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  highlights: string[];
  type: "professional" | "personal";
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
}
