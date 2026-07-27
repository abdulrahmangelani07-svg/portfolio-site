export interface ProjectEntry {
  name: string;
  tagline: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  highlights: string[];
}

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    name: "Enterprise Partner Onboarding & Digital Financial Services Platform",
    tagline: "Full-stack enterprise onboarding with microservices architecture",
    role: "Java Full Stack Developer",
    company: "Instant Mudra Technologies Pvt Ltd",
    period: "Jan 2025 — Present",
    description:
      "A full-stack enterprise onboarding and partner management system built on a microservices architecture using Java, Spring Boot, Hibernate/JPA, MySQL, and Angular-based frontend modules. The platform supports hierarchy-based partner structures, KYC document verification, and integrated third-party financial services including Payment Gateway, Payout, BBPS, AEPS, and DMT.",
    technologies: [
      "Java",
      "Spring Boot",
      "Angular",
      "Hibernate",
      "MySQL",
      "Spring Security",
      "JWT",
      "REST APIs",
      "Microservices",
    ],
    highlights: [
      "Built hierarchy-based partner structures (Retailer, Distributor, Super Distributor, Partner, White Label, Enterprise)",
      "Implemented KYC document verification for Aadhaar, PAN, Business Proof, and Shop documents with GST check APIs",
      "Integrated Payment Gateway, Payout, BBPS, AEPS, and DMT financial services APIs",
      "Implemented transaction processing and wallet functionality for financial integrations",
      "Secured application access using Spring Security and JWT authentication",
      "Supported CI/CD-based build and deployment workflows for the platform",
    ],
  },
  {
    name: "Staycove",
    tagline: "Full-featured property rental and booking platform",
    role: "Java Full Stack Developer",
    company: "Stylus Systems Private Limited",
    period: "Jul 2022 — Dec 2024",
    description:
      "A full-stack property rental and booking platform covering user management, property listings, advanced search and filters, bookings, favourites, and a review and rating system. Built with Spring Boot, Hibernate/JPA, and MySQL, with SMS/WhatsApp notifications and PDF generation for booking confirmations and invoices.",
    technologies: [
      "Java 8",
      "Spring Boot",
      "Spring MVC",
      "Hibernate",
      "MySQL",
      "AWS S3",
      "REST APIs",
      "Spring Security",
      "JWT",
    ],
    highlights: [
      "Property listing and management with photos, descriptions, and pricing",
      "Booking system with reservation management and availability tracking",
      "User and host management with role-based access control",
      "Reviews, ratings, and favourites module",
      "SMS and WhatsApp notification integrations for booking updates",
      "PDF generation for invoices, booking confirmations, and itineraries",
      "AWS S3 integration for secure media asset storage and delivery",
      "Centralized exception handling and Postman-based API testing",
    ],
  },
];
