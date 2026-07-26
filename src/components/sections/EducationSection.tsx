import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const EDUCATION_DATA = [
  {
    degree: "Bachelor of Engineering in Information Technology",
    institution: "Universal College of Engineering",
    location: "Mumbai, India",
  },
  {
    degree: "Diploma in IT Engineering",
    institution: "Vidyalankar Polytechnic",
    location: "Mumbai, India",
  },
] as const;

const AWARDS_DATA = [
  {
    title: "Best Employee Award",
    detail: "Received for six consecutive months in recognition of consistent performance and delivery",
  },
] as const;

function GraduationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function AwardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 lg:py-32">
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-primary/[0.02] blur-3xl" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          label="Education"
          title="Academic background"
          description="Formal education and professional recognition."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Education column */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <GraduationIcon className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted">
                Education
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              {EDUCATION_DATA.map((edu) => (
                <div
                  key={edu.degree}
                  className="group relative rounded-xl border border-surface-border bg-surface/60 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-surface-elevated/80"
                >
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-primary/40 to-secondary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <h4 className="text-base font-bold text-text-primary">
                    {edu.degree}
                  </h4>
                  <p className="mt-1.5 text-sm font-medium text-text-secondary">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Awards column */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <AwardIcon className="h-5 w-5 text-secondary" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted">
                Awards &amp; Recognition
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              {AWARDS_DATA.map((award) => (
                <div
                  key={award.title}
                  className="group relative rounded-xl border border-surface-border bg-surface/60 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-surface-elevated/80"
                >
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-secondary/40 to-primary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <h4 className="text-base font-bold text-text-primary">
                    {award.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-text-secondary">
                    {award.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
