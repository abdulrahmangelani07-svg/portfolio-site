import type { SkillCategory } from "@/lib/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Java", "Java 8", "JavaScript", "HTML"],
  },
  {
    category: "Frameworks & Architecture",
    items: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Hibernate JPA/ORM",
      "Angular",
      "J2EE",
      "JSP / Servlets",
      "Microservices Architecture",
    ],
  },
  {
    category: "Database",
    items: ["MySQL", "Oracle"],
  },
  {
    category: "Security",
    items: ["JWT (JSON Web Token)", "Spring Security"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS S3", "CI/CD Pipeline"],
  },
  {
    category: "API & Development Tools",
    items: ["RESTful APIs", "Postman", "IntelliJ IDEA", "Maven"],
  },
  {
    category: "Testing & Methodology",
    items: ["JUnit", "Git", "GitHub", "OOP Concepts", "ER Diagrams / Database Design"],
  },
];
