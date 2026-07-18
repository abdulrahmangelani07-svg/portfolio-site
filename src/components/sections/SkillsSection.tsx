import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { SKILL_CATEGORIES } from "@/data/skills";

const CATEGORY_ACCENT: Record<string, string> = {
  Languages: "from-cyan-400 to-cyan-600",
  "Frameworks & Architecture": "from-purple-400 to-purple-600",
  Database: "from-amber-400 to-amber-600",
  Security: "from-rose-400 to-rose-600",
  "Cloud & Storage": "from-sky-400 to-sky-600",
  "API & Development Tools": "from-emerald-400 to-emerald-600",
  "DevOps & Methodology": "from-indigo-400 to-indigo-600",
};

const CATEGORY_DOT: Record<string, string> = {
  Languages: "bg-cyan-400",
  "Frameworks & Architecture": "bg-purple-400",
  Database: "bg-amber-400",
  Security: "bg-rose-400",
  "Cloud & Storage": "bg-sky-400",
  "API & Development Tools": "bg-emerald-400",
  "DevOps & Methodology": "bg-indigo-400",
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full bg-secondary/[0.02] blur-3xl" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          label="Skills"
          title="Technical expertise"
          description="Technologies and tools I work with to build production-grade backend systems."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.category}
              className="group relative rounded-xl border border-surface-border bg-surface/60 p-6 backdrop-blur-sm transition-all duration-300 hover:border-surface-border hover:bg-surface-elevated/80"
            >
              {/* Top accent gradient line */}
              <div
                className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${CATEGORY_ACCENT[cat.category] ?? "from-primary to-secondary"} opacity-40 transition-opacity duration-300 group-hover:opacity-80`}
              />

              {/* Header */}
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${CATEGORY_DOT[cat.category] ?? "bg-primary"}`}
                  />
                  <h3 className="text-sm font-semibold tracking-wide text-text-primary">
                    {cat.category}
                  </h3>
                </div>
                <span className="rounded-md bg-surface-elevated px-2 py-0.5 text-xs font-medium text-text-muted">
                  {cat.items.length}
                </span>
              </div>

              {/* Skills list */}
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-surface-border bg-background/50 px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-200 group-hover:border-surface-border group-hover:text-text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
