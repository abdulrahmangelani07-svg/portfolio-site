import type { SkillCategory } from "@/lib/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Java", "Java 8", "Java 17", "JSP / Servlets", "HTML", "JavaScript"],
  },
  {
    category: "Frameworks & Architecture",
    items: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Hibernate ORM",
      "Microservices Architecture",
    ],
  },
  {
    category: "Database",
    items: ["MySQL"],
  },
  {
    category: "Security",
    items: ["JWT Tokens", "Encryption / Decryption", "MD5 / SHA Hashing"],
  },
  {
    category: "Cloud & Storage",
    items: ["AWS S3"],
  },
  {
    category: "API & Development Tools",
    items: ["REST APIs", "Postman", "IntelliJ IDEA"],
  },
  {
    category: "DevOps & Methodology",
    items: ["Git", "GitHub", "CI/CD Pipeline", "OOP", "ER Diagrams", "JUnit"],
  },
];
