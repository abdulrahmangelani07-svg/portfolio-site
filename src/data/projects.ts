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
    name: "Digital Fintech Transaction & Payment Platform",
    tagline: "Scalable backend for multi-product financial services",
    role: "Java Backend Developer",
    company: "Instant Mudra Technologies Pvt Ltd",
    period: "Dec 2024 — Present",
    description:
      "A comprehensive fintech backend platform built to support multiple digital financial services including payment processing, fund disbursement, domestic money transfers, and bill payments. The system handles secure transaction processing, third-party API integrations, real-time status tracking, and vendor routing to ensure reliable and compliant financial operations.",
    technologies: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
      "REST APIs",
    ],
    highlights: [
      "Supports Payment Gateway, Payouts, DMT, AEPS, and BBPS product modules",
      "Secure transaction processing with encryption, decryption, and vendor-specific signing",
      "Dynamic vendor routing based on service type, sub-product, and provider availability",
      "Transaction lifecycle management with status mapping and reconciliation logic",
      "JWT-based authentication with hashing (MD5/SHA) for API security",
    ],
  },
  {
    name: "Staycove",
    tagline: "Full-featured vacation rental booking platform",
    role: "Java Developer",
    company: "Direction Software LLP",
    period: "Sept 2021 — Dec 2024",
    description:
      "An online platform for booking vacation rentals and short-term accommodations. The system enables travelers to search, book, and review properties while allowing property owners to list and manage their rentals. Includes user management, property listings, advanced search and filters, a booking system, reviews and ratings, and an admin dashboard.",
    technologies: [
      "Java 8",
      "Spring Boot",
      "Hibernate",
      "MySQL",
      "AWS S3",
      "REST APIs",
    ],
    highlights: [
      "Property listing and management with photos, descriptions, and pricing",
      "Booking system with reservation management and availability tracking",
      "User and host management with role-based access control",
      "Reviews, ratings, and favourites module",
      "SMS and WhatsApp notification integrations for booking updates",
      "PDF generation for invoices, booking confirmations, and itineraries",
      "AWS S3 integration for media asset storage and delivery",
      "Admin dashboard for platform management",
    ],
  },
];
