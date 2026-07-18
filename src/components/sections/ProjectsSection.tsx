import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS_DATA } from "@/data/projects";

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 h-[500px] w-[500px] rounded-full bg-secondary/[0.02] blur-3xl" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          label="Projects"
          title="Featured work"
          description="Key projects showcasing backend engineering across fintech and enterprise domains."
        />

        <div className="flex flex-col gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <article
              key={project.name}
              className="group relative rounded-2xl border border-surface-border bg-surface/60 p-8 backdrop-blur-sm transition-all duration-300 hover:bg-surface-elevated/80 lg:p-10"
            >
              {/* Top accent */}
              <div
                className={`absolute top-0 left-8 right-8 h-px bg-gradient-to-r ${index === 0 ? "from-primary/60 via-primary/30 to-secondary/60" : "from-secondary/60 via-secondary/30 to-primary/60"}`}
              />

              <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
                {/* Left: project info */}
                <div className="flex flex-col gap-5 lg:w-2/5">
                  {/* Badge */}
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-surface-border bg-surface-elevated px-3 py-1 text-xs font-medium text-text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-secondary" />
                    {project.period}
                  </span>

                  {/* Title */}
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-text-primary lg:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Role + Company */}
                  <div className="rounded-lg border border-surface-border bg-background/40 px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                      Role
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-text-primary">
                      {project.role}
                    </p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {project.company}
                    </p>
                  </div>

                  {/* Tech stack */}
                  <div>
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-text-muted">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-surface-border bg-background/50 px-3 py-1 text-xs font-medium text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: description + highlights */}
                <div className="flex flex-col gap-5 lg:w-3/5">
                  <p className="text-sm leading-relaxed text-text-secondary lg:text-base">
                    {project.description}
                  </p>

                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                      Key Contributions
                    </p>
                    <ul className="space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                        >
                          <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/60" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Confidential notice */}
              <div className="mt-6 flex items-center gap-2 rounded-lg border border-surface-border bg-surface-elevated/50 px-4 py-2.5">
                <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 text-text-muted" />
                <p className="text-xs text-text-muted">
                  Specific vendor names, internal URLs, and proprietary details
                  are withheld for confidentiality.
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
