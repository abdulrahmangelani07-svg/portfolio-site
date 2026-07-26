export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  period: string;
  isCurrent: boolean;
  projectName?: string;
  technologies: string[];
  highlights: string[];
}

export const EXPERIENCE_DATA: ExperienceEntry[] = [
  {
    company: "Instant Mudra Technologies Pvt Ltd",
    role: "Java Full Stack Developer",
    location: "Mumbai, India",
    period: "Jan 2025 — Present",
    isCurrent: true,
    projectName: "Enterprise Partner Onboarding & Digital Financial Services Platform",
    technologies: [
      "Java",
      "Spring Boot",
      "Angular",
      "Spring Security",
      "JWT",
      "Hibernate",
      "MySQL",
      "REST APIs",
      "Microservices",
    ],
    highlights: [
      "Developing and maintaining backend microservices and RESTful APIs using Java, Spring Boot, and Hibernate/JPA with reliable service-to-service communication",
      "Building Angular-based frontend interfaces integrated with backend microservices via REST APIs for enterprise application workflows",
      "Implementing secure authentication and authorization using Spring Security and JWT, with MySQL data persistence",
      "Building hierarchy-based partner structures (Retailer, Distributor, Super Distributor, Partner, White Label, Enterprise) for enterprise onboarding workflows",
      "Implementing KYC document verification modules for Aadhaar, PAN, Business Proof, and Shop documents with validation and GST check APIs",
      "Integrating third-party financial services APIs including Payment Gateway, Payout, BBPS, AEPS, and DMT",
      "Supporting CI/CD pipeline processes and deployment workflows for application builds and releases",
    ],
  },
  {
    company: "Stylus Systems Private Limited",
    role: "Java Full Stack Developer",
    location: "Mumbai, India",
    period: "Nov 2022 — Dec 2024",
    isCurrent: false,
    projectName: "Staycove — Property Rental & Booking Platform",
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
      "Developed and maintained enterprise application modules using Java, Spring Boot, Spring MVC, and Hibernate with RESTful API integration",
      "Implemented Spring Security with JWT for secure user authentication and managed MySQL database schemas and queries",
      "Built a booking system managing reservations, availability checks, and status tracking",
      "Integrated SMS and WhatsApp notification integrations for booking confirmations and updates",
      "Built PDF generation features for invoices, booking confirmations, and itineraries",
      "Utilized AWS S3 for secure storage of property images, user documents, and generated PDFs",
      "Applied centralized exception handling and used Postman for API testing to ensure reliability",
    ],
  },
];
