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
    role: "Java Backend Developer",
    location: "Mumbai, India",
    period: "Dec 2024 — Present",
    isCurrent: true,
    projectName: "Digital Fintech Transaction & Payment Platform",
    technologies: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
      "REST APIs",
    ],
    highlights: [
      "Developing a scalable fintech backend platform supporting payment gateway, payouts, domestic money transfer, AEPS, and BBPS services",
      "Building secure RESTful APIs with Spring Boot for transaction processing, vendor routing, and real-time status tracking",
      "Implementing JWT-based authentication, encryption/decryption, and vendor-specific signing mechanisms for secure API communication",
      "Designing dynamic vendor routing logic to select third-party financial service providers based on service type and availability",
      "Managing transaction lifecycle with proper status mapping, database updates, and reconciliation logic",
      "Integrating multiple third-party financial service providers for payment processing and fund disbursement",
    ],
  },
  {
    company: "Direction Software LLP",
    role: "Java Developer",
    location: "Mumbai, India",
    period: "Sept 2021 — Dec 2024",
    isCurrent: false,
    projectName: "Staycove — Vacation Rental Booking Platform",
    technologies: [
      "Java 8",
      "Spring Boot",
      "Hibernate",
      "MySQL",
      "AWS S3",
      "REST APIs",
    ],
    highlights: [
      "Developed RESTful APIs using Spring Boot for property listings, booking, availability, and user management",
      "Implemented user and host management modules with role-based access and profile handling",
      "Built a booking system managing reservations, availability checks, and status tracking",
      "Integrated Spring Security with JWT tokens for secure authentication across all services",
      "Utilized AWS S3 for storage of property images, user documents, and generated PDFs",
      "Developed SMS and WhatsApp notification integrations for booking confirmations and updates",
      "Built PDF generation features for invoices, booking confirmations, and itineraries",
      "Designed MySQL database schemas and Hibernate mappings for complex data relationships",
    ],
  },
];
