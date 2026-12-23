"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";
import { GitHubIcon } from "./icons";
import { EASE_OUT } from "./motion-primitives";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { id: "about", href: "/#about", label: "About" },
  { id: "tools", href: "/#tools", label: "Tools" },
  { id: "work", href: "/#work", label: "Projects" },
  { id: "certifications", href: "/#certifications", label: "Certifications" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollSection, setScrollSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActive = () => {
      // Clear highlight when near the top hero section
      if (window.scrollY < 260) {
        setScrollSection(null);
        return;
      }

      const marker = window.scrollY + window.innerHeight * 0.32;
      let current: string | null = null;
      for (const el of elements) {
        if (el.offsetTop <= marker) {
          current = el.id;
        }
      }
      setScrollSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  const activeSection =
    pathname === "/"
      ? scrollSection
      : pathname.startsWith("/work")
        ? "work"
        : pathname.startsWith("/certifications")
          ? "certifications"
          : null;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-fg transition-colors hover:text-ocean-bright"
        >
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] md:flex">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`group relative py-1.5 font-medium transition-colors duration-200 ${
                  isActive ? "text-ocean-bright" : "text-muted hover:text-fg"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full bg-ocean-bright transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="btn-kinetic group inline-flex h-10 items-center gap-1.5 rounded-full border border-line-strong bg-panel/85 px-3.5 text-fg shadow-sm backdrop-blur-md hover:border-ocean-bright/70 hover:text-ocean-bright"
          >
            <GitHubIcon className="size-4" />
            <ArrowUpRight
              className="size-3.5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ocean-bright"
              aria-hidden="true"
            />
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:border-ocean-bright/60 hover:text-fg md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, transform: "translateY(-8px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: "translateY(-8px)" }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="border-t border-line bg-bg/95 px-4 py-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-base transition-colors hover:bg-panel ${
                      isActive ? "bg-panel/80 font-medium text-ocean-bright" : "text-muted hover:text-fg"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/work"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base text-muted transition-colors hover:bg-panel hover:text-fg"
              >
                All Projects
              </Link>
              <Link
                href="/certifications"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base text-muted transition-colors hover:bg-panel hover:text-fg"
              >
                All Certifications
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
