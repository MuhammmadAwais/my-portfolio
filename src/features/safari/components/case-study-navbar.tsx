"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

export interface CaseStudyNavbarProps {
  projectSlug: string;
  projectShortName: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
}

interface CaseStudyNavItem {
  id: string;
  label: string;
  href: string;
}

const CASE_STUDY_NAV_ITEMS: readonly CaseStudyNavItem[] = [
  { id: "challenge", label: "Challenge", href: "#challenge" },
  { id: "approach", label: "Approach", href: "#approach" },
  { id: "architecture", label: "Architecture", href: "#architecture" },
  { id: "decisions", label: "Decisions", href: "#decisions" },
  { id: "results", label: "Results", href: "#results" },
];

function DualArrowUpRight() {
  return (
    <span className="classic-arrow-swap" aria-hidden="true">
      <ArrowUpRight className="size-3.5" strokeWidth={2} />
      <ArrowUpRight className="size-3.5" strokeWidth={2} />
    </span>
  );
}

/**
 * Sibling classic navbar to `EditorialNavbar` for `/projects/[slug]/case-study`.
 * - 100% transparent at top with generous breathing room → frosted glass on scroll
 * - Exact 3-zone symmetrical balance: unobstructed `AWAIS°` wordmark left,
 *   centered section links with left-in/right-out underline hover, and
 *   glow-free monochrome primary CTA right
 */
export function CaseStudyNavbar({
  projectSlug,
  projectShortName,
  liveUrl,
  githubUrl,
}: CaseStudyNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 18);
      if (y < 240) {
        setActiveId("");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = CASE_STUDY_NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && window.scrollY >= 200) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-22% 0px -64% 0px", threshold: 0.05 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const elevated = isScrolled || isOpen;

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 border-b transition-all duration-300",
        elevated
          ? "bg-showcase-bg/86 border-showcase-border py-3.5 backdrop-blur-xl"
          : "border-transparent bg-transparent py-6"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 sm:px-10">
        {/* Left: Unobstructed AWAIS° Wordmark (1:1 Match with EditorialNavbar) */}
        <div className="flex flex-1 items-center justify-start">
          <Link
            href="/editorial"
            aria-label="Awais — Editorial Portfolio"
            className="focus-visible:outline-ring inline-flex items-center opacity-95 transition-opacity hover:opacity-100 focus-visible:outline-2"
          >
            <BrandWordmark size="md" priority />
          </Link>
        </div>

        {/* Center: Mathematically Centered Section Links */}
        <nav
          className="hidden shrink-0 lg:flex"
          aria-label="Case study sections"
        >
          <ul className="flex items-center gap-7 xl:gap-9">
            {CASE_STUDY_NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    data-active={isActive ? "true" : "false"}
                    className={cn(
                      "unified-nav-link focus-visible:outline-none",
                      isActive
                        ? "text-showcase-ink"
                        : "text-showcase-ink-muted hover:text-showcase-ink focus-visible:text-showcase-ink"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Minimal Theme Toggle + Ghost GitHub Link + Classic Monochrome Primary CTA */}
        <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-2.5">
          <ThemeToggle
            variant="bare"
            className="text-showcase-ink-muted hover:text-showcase-ink hover:bg-showcase-surface-muted/80 h-9 w-9 rounded-full"
          />

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-showcase-ink-secondary hover:text-showcase-ink hover:bg-showcase-surface-muted/70 focus-visible:outline-ring hidden items-center gap-1 rounded-full px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 sm:inline-flex"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="size-3.5 opacity-75"
                aria-hidden="true"
              />
            </a>
          ) : null}

          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover focus-visible:outline-ring hidden items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold tracking-[-0.01em] focus-visible:outline-2 sm:inline-flex"
            >
              <span>Live Site</span>
              <DualArrowUpRight />
            </a>
          ) : (
            <Link
              href="/contact"
              className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover focus-visible:outline-ring hidden items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold tracking-[-0.01em] focus-visible:outline-2 sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <DualArrowUpRight />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="text-showcase-ink-secondary hover:text-showcase-ink hover:bg-showcase-surface-muted/80 inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors focus:outline-none lg:hidden"
            aria-label="Toggle case study menu"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Horizontal Reading Progress Hairline (Left -> Right Below Navbar) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className={cn(
          "bg-showcase-accent pointer-events-none absolute right-0 -bottom-px left-0 h-[2px] origin-left transition-opacity duration-300",
          isScrolled ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Mobile / Tablet Section & CTA Drawer */}
      <div
        className={cn(
          "bg-showcase-surface/95 border-showcase-border overflow-hidden backdrop-blur-xl transition-all duration-300 ease-in-out lg:hidden",
          isOpen ? "mt-3.5 max-h-96 border-t" : "max-h-0"
        )}
      >
        <nav
          className="flex flex-col gap-1 px-6 py-5"
          aria-label="Mobile case study navigation"
        >
          <Link
            href={`/projects/${projectSlug}`}
            onClick={() => setIsOpen(false)}
            className="text-showcase-ink hover:bg-showcase-surface-muted/70 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
          >
            ← {projectShortName} Interactive Stage
          </Link>

          {CASE_STUDY_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-showcase-ink-secondary hover:text-showcase-ink hover:bg-showcase-surface-muted/70 rounded-xl px-4 py-2.5 text-base font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="mt-3 flex flex-wrap items-center gap-2.5 pt-2 sm:hidden">
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="border-showcase-border bg-showcase-surface text-showcase-ink inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold"
              >
                <span>GitHub</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
              >
                <span>Live Site</span>
                <DualArrowUpRight />
              </a>
            ) : (
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
              >
                <span>Let&apos;s Talk</span>
                <DualArrowUpRight />
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
