import Container from "@/components/ui/Container";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden lg:min-h-[calc(100vh-5rem)]">
        {/* Background gradient orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-secondary/5 blur-3xl" />
        </div>

        <Container className="relative z-10">
          <div className="flex flex-col gap-8 py-20 lg:gap-12 lg:py-32">
            {/* Status badge */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                Available for opportunities
              </span>
            </div>

            {/* Main heading */}
            <div className="max-w-4xl">
              <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-7xl">
                Building robust{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  full-stack systems
                </span>{" "}
                with Java &amp; Spring Boot
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-text-secondary lg:text-xl">
                IT Engineer &amp; Java Full Stack Developer with 3.8 years of
                experience. Specializing in building secure, high-performance
                enterprise applications with Spring Boot, Java, and AWS.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-primary/30 hover:brightness-110"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface-elevated px-6 text-sm font-semibold text-text-primary transition-all hover:border-primary/50 hover:text-primary"
              >
                Get In Touch
              </a>
              <a
                href="/resume.pdf"
                download
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface-elevated px-6 text-sm font-semibold text-text-primary transition-all hover:border-primary/50 hover:text-primary"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                Download Resume
              </a>
            </div>

            {/* Quick tech stack */}
            <div className="flex flex-wrap gap-3 pt-4">
              {["Java", "Spring Boot", "Angular", "Hibernate", "MySQL", "AWS", "REST APIs", "Microservices"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-surface-border bg-surface/50 px-3 py-1 text-xs font-medium text-text-muted"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </Container>
      </section>

      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}
