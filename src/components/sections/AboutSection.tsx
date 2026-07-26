import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const STATS = [
  { value: "3.8+", label: "Years Experience" },
  { value: "2", label: "Professional Roles" },
  { value: "8+", label: "Core Technologies" },
  { value: "100%", label: "Full Stack Focus" },
] as const;

const FOCUS_AREAS = [
  "Java & Spring Ecosystem",
  "Angular Frontend Development",
  "RESTful API & Microservices",
  "Fintech & Enterprise Platforms",
  "Database Design & ORM",
  "Cloud, Security & CI/CD",
] as const;

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.03] blur-3xl" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          label="About"
          title="Crafting reliable full-stack architecture"
          description="A focused full-stack developer building systems that handle real-world financial transactions and enterprise workloads."
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Left column: summary + focus areas */}
          <div className="flex flex-col gap-10 lg:col-span-3">
            {/* Professional summary */}
            <div className="space-y-5">
              <p className="text-base leading-relaxed text-text-secondary lg:text-lg">
                I am a Java Full Stack Developer with over 3.8 years of hands-on
                experience developing and integrating enterprise web application
                modules. My work centers on{" "}
                <span className="font-medium text-text-primary">
                  Java &amp; Spring Boot
                </span>
                ,{" "}
                <span className="font-medium text-text-primary">
                  Angular
                </span>
                , and{" "}
                <span className="font-medium text-text-primary">
                  RESTful API architecture
                </span>
                .
              </p>
              <p className="text-base leading-relaxed text-text-secondary lg:text-lg">
                Currently, I develop enterprise onboarding and digital financial
                services platforms with microservices architecture, Angular-based
                frontend modules, and third-party financial API integrations
                including Payment Gateway, Payout, BBPS, AEPS, and DMT.
                Previously, I contributed to enterprise booking platforms with
                complex modules spanning user management, property listings,
                reservation workflows, and real-time notifications.
              </p>
              <p className="text-base leading-relaxed text-text-secondary lg:text-lg">
                I bring practical experience with{" "}
                <span className="font-medium text-text-primary">
                  Spring Security &amp; JWT authentication
                </span>
                ,{" "}
                <span className="font-medium text-text-primary">
                  AWS S3 integration
                </span>
                ,{" "}
                <span className="font-medium text-text-primary">
                  MySQL database design
                </span>
                , and{" "}
                <span className="font-medium text-text-primary">
                  CI/CD deployment workflows
                </span>
                {" "}for production-grade applications.
              </p>
            </div>

            {/* Focus areas */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
                Core Focus Areas
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {FOCUS_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-lg border border-surface-border bg-surface/50 px-3.5 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary" />
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: stats card */}
          <div className="lg:col-span-2">
            <div className="relative rounded-2xl border border-surface-border bg-surface/60 p-8 backdrop-blur-sm">
              {/* Corner gradient accent */}
              <div className="pointer-events-none absolute -top-px -left-px h-24 w-24 rounded-tl-2xl bg-gradient-to-br from-primary/20 to-transparent" />
              <div className="pointer-events-none absolute -right-px -bottom-px h-24 w-24 rounded-br-2xl bg-gradient-to-tl from-secondary/20 to-transparent" />

              <h3 className="mb-8 text-sm font-semibold uppercase tracking-wider text-text-muted">
                At a Glance
              </h3>

              <div className="grid grid-cols-2 gap-8">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent lg:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="my-8 h-px bg-surface-border" />

              {/* Quick facts */}
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-text-secondary">
                    <span className="font-medium text-text-primary">
                      Java Full Stack Developer
                    </span>{" "}
                    at Instant Mudra Technologies Pvt Ltd
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                  <span className="text-text-secondary">
                    <span className="font-medium text-text-primary">
                      Java Full Stack Developer
                    </span>{" "}
                    at Stylus Systems Private Limited
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-text-secondary">
                    B.E. in{" "}
                    <span className="font-medium text-text-primary">
                      Information Technology
                    </span>
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                  <span className="text-text-secondary">
                    <span className="font-medium text-text-primary">
                      Best Employee Award
                    </span>{" "}
                    — six consecutive months
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
