import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { EXPERIENCE_DATA } from "@/data/experience";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-primary/[0.02] blur-3xl" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          label="Experience"
          title="Professional journey"
          description="Roles and responsibilities that have shaped my backend engineering expertise."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line — desktop: centered in left column, mobile: left edge */}
          <div className="absolute top-0 bottom-0 left-[19px] w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-transparent lg:left-1/2 lg:-translate-x-px" />

          <div className="flex flex-col gap-12 lg:gap-16">
            {EXPERIENCE_DATA.map((entry, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={entry.company}
                  className="relative flex flex-col lg:flex-row"
                >
                  {/* Desktop: alternate sides */}
                  {/* Left spacer (even entries) or left card (odd entries) */}
                  {isLeft ? (
                    <>
                      {/* Left card */}
                      <div className="w-full pl-12 lg:w-1/2 lg:pl-0 lg:pr-12">
                        <ExperienceCard entry={entry} />
                      </div>
                      {/* Right spacer */}
                      <div className="hidden w-1/2 lg:block" />
                    </>
                  ) : (
                    <>
                      {/* Left spacer */}
                      <div className="hidden w-1/2 lg:block" />
                      {/* Right card */}
                      <div className="w-full pl-12 lg:w-1/2 lg:pl-12 lg:pr-0">
                        <ExperienceCard entry={entry} />
                      </div>
                    </>
                  )}

                  {/* Timeline dot — always centered on the line */}
                  <div className="absolute top-6 left-[19px] -translate-x-1/2 lg:left-1/2">
                    {entry.isCurrent ? (
                      <span className="relative flex h-4 w-4">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40" />
                        <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-primary bg-background" />
                      </span>
                    ) : (
                      <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-surface-border bg-surface-elevated" />
                    )}
                  </div>

                  {/* Mobile: all cards go below the dot */}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ExperienceCard({
  entry,
}: {
  entry: (typeof EXPERIENCE_DATA)[number];
}) {
  return (
    <div className="group relative rounded-xl border border-surface-border bg-surface/60 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-surface-elevated/80">
      {/* Top accent line */}
      <div
        className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${entry.isCurrent ? "from-primary to-secondary" : "from-text-muted/30 to-text-muted/10"} transition-opacity duration-300`}
      />

      {/* Header */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-lg font-bold text-text-primary">
              {entry.role}
            </h3>
            {entry.isCurrent && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Current
              </span>
            )}
          </div>
          <p className="mt-1 text-sm font-medium text-text-secondary">
            {entry.company}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium text-text-muted">{entry.period}</p>
          <p className="mt-0.5 text-xs text-text-muted">{entry.location}</p>
        </div>
      </div>

      {/* Project name */}
      {entry.projectName && (
        <div className="mb-4 rounded-lg border border-surface-border bg-background/40 px-3.5 py-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Project
          </p>
          <p className="mt-0.5 text-sm font-medium text-text-primary">
            {entry.projectName}
          </p>
        </div>
      )}

      {/* Technologies */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {entry.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-surface-border bg-background/50 px-2 py-0.5 text-[11px] font-medium text-text-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Highlights */}
      <ul className="space-y-2.5">
        {entry.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary">
            <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/60" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
