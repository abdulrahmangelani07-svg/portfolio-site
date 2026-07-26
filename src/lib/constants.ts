import type { NavLink } from "./types";

export const SITE_CONFIG = {
  name: "Abdul Rahman Matwawala",
  title: "Java Full Stack Developer | Portfolio",
  description:
    "Professional portfolio of Abdul Rahman Matwawala — Java Full Stack Developer specializing in Spring Boot, Angular, Hibernate, and scalable microservices.",
  url: "https://yourdomain.com",
  email: "abdulrahmangelani07@gmail.com",
  phone: "+971 544501276",
  location: "Dubai, UAE",
} as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/abdul-rahman-matwawala-61bb982b3",
  github: "https://github.com/your-username",
  twitter: "https://twitter.com/your-handle",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Resume", href: "/resume.pdf", isExternal: true },
  { label: "Contact", href: "#contact" },
];
