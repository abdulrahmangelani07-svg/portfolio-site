"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-surface/80 backdrop-blur-xl border-b border-surface-border shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="text-lg font-bold tracking-tight lg:text-xl"
          >
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {SITE_CONFIG.name.split(" ")[0]}
            </span>
            <span className="text-text-primary">
              {" "}
              {SITE_CONFIG.name.split(" ").slice(1).join(" ")}
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  {...(link.isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="ml-2">
              <Link
                href="#contact"
                className="rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Contact Me
              </Link>
            </li>
          </ul>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            <span
              className={cn(
                "absolute h-0.5 w-6 bg-text-primary transition-all duration-300",
                mobileOpen ? "rotate-45 translate-y-0" : "-translate-y-2"
              )}
            />
            <span
              className={cn(
                "absolute h-0.5 w-6 bg-text-primary transition-all duration-300",
                mobileOpen ? "opacity-0" : "opacity-100"
              )}
            />
            <span
              className={cn(
                "absolute h-0.5 w-6 bg-text-primary transition-all duration-300",
                mobileOpen ? "-rotate-45 translate-y-0" : "translate-y-2"
              )}
            />
          </button>
        </nav>
      </Container>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <Container className="flex h-full items-center">
          <ul className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  {...(link.isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-2xl font-medium text-text-primary transition-colors hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#contact"
                className="inline-block rounded-lg bg-gradient-to-r from-primary to-secondary px-6 py-3 text-lg font-semibold text-white"
                onClick={() => setMobileOpen(false)}
              >
                Contact Me
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </header>
  );
}
