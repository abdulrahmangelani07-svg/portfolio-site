import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

const CONTACT_METHODS = [
  {
    icon: MailIcon,
    label: "Email",
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
  },
  {
    icon: PhoneIcon,
    label: "Phone",
    value: SITE_CONFIG.phone,
    href: `tel:${SITE_CONFIG.phone}`,
  },
  {
    icon: MapPinIcon,
    label: "Location",
    value: SITE_CONFIG.location,
    href: null,
  },
] as const;

const SOCIAL_ITEMS = [
  { icon: GithubIcon, href: SOCIAL_LINKS.github, label: "GitHub" },
  { icon: LinkedinIcon, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
] as const;

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.02] blur-3xl" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          label="Contact"
          title="Get in touch"
          description="Open to new opportunities, collaborations, and technical discussions."
        />

        <div className="mx-auto max-w-2xl">
          {/* Contact card */}
          <div className="relative rounded-2xl border border-surface-border bg-surface/60 p-8 backdrop-blur-sm lg:p-10">
            {/* Corner accents */}
            <div className="pointer-events-none absolute -top-px -left-px h-20 w-20 rounded-tl-2xl bg-gradient-to-br from-primary/15 to-transparent" />
            <div className="pointer-events-none absolute -right-px -bottom-px h-20 w-20 rounded-br-2xl bg-gradient-to-tl from-secondary/15 to-transparent" />

            {/* Contact methods */}
            <div className="flex flex-col gap-5">
              {CONTACT_METHODS.map((method) => (
                <div key={method.label} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-surface-border bg-surface-elevated">
                    <method.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                      {method.label}
                    </p>
                    {method.href ? (
                      <a
                        href={method.href}
                        className="mt-0.5 block truncate text-sm font-medium text-text-primary transition-colors hover:text-primary"
                      >
                        {method.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium text-text-primary">
                        {method.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-8 h-px bg-surface-border" />

            {/* Social links */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-text-muted">
                Connect
              </p>
              <div className="flex items-center gap-3">
                {SOCIAL_ITEMS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-surface-border bg-surface-elevated text-text-secondary transition-all hover:border-primary/50 hover:text-primary"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Note */}
            <p className="mt-8 text-center text-xs text-text-muted">
              Replace placeholder LinkedIn and GitHub URLs in{" "}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 text-[11px] font-mono text-primary/80">
                src/lib/constants.ts
              </code>{" "}
              before deployment.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
