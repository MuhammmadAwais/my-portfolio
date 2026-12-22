"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Menu, X } from "lucide-react";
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

/**
 * Sibling navbar to `EditorialNavbar` for `/projects/[slug]/case-study`.
 * - 100% transparent with generous breathing room at scroll top (`scrollY <= 18`)
 * - Transitions to frosted glass on scroll
 * - Shares identical `AWAIS°` BrandWordmark geometry, `.unified-nav-link`
 *   animated accent underline hover, and `.unified-nav-cta` prominent primary CTA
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

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 18);
      if (y < 220) {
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
          ? "bg-showcase-bg/84 border-showcase-border py-3.5 backdrop-blur-xl"
          : "border-transparent bg-transparent py-6"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 sm:px-10">
        {/* Left: Identical AWAIS° Wordmark + Project Showcase Back Pill */}
        <div className="flex min-w-0 shrink-0 items-center gap-3.5">
          <Link
            href="/editorial"
            aria-label="Awais — Editorial Portfolio"
            className="focus-visible:outline-ring inline-flex items-center opacity-95 transition-opacity hover:opacity-100 focus-visible:outline-2"
          >
            <BrandWordmark size="md" priority />
          </Link>

          <span
            aria-hidden="true"
            className="bg-showcase-border hidden h-4 w-px sm:block"
          />

          <Link
            href={`/projects/${projectSlug}`}
            className="group text-showcase-ink-secondary hover:text-showcase-accent focus-visible:outline-ring inline-flex min-w-0 items-center gap-1.5 text-xs font-medium transition-colors focus-visible:outline-2 sm:text-sm"
          >
            <ArrowLeft
              className="size-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span className="max-w-28 truncate sm:max-w-44">
              {projectShortName}
            </span>
          </Link>
        </div>

        {/* Center: Case Study Section Links with Identical Animated Accent Underline */}
        <nav className="hidden lg:flex" aria-label="Case study sections">
          <ul className="flex items-center gap-7">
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
                        ? "text-showcase-accent"
                        : "text-showcase-ink-secondary hover:text-showcase-accent focus-visible:text-showcase-accent"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Theme Toggle + Secondary GitHub Pill + Prominent Primary CTA */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <ThemeToggle
            variant="bare"
            className="text-showcase-ink-muted hover:text-showcase-ink hover:bg-showcase-surface-muted/80 h-9 w-9 rounded-full"
          />

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-showcase-border bg-showcase-surface/75 text-showcase-ink hover:border-showcase-accent/50 hover:text-showcase-accent focus-visible:outline-ring hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-md transition-all focus-visible:outline-2 sm:inline-flex"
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
              className="unified-nav-cta bg-showcase-accent text-editorial-accent-foreground focus-visible:outline-ring hidden items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold hover:opacity-95 focus-visible:outline-2 sm:inline-flex"
            >
              <span>Live Site</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href="/contact"
              className="unified-nav-cta bg-showcase-accent text-editorial-accent-foreground focus-visible:outline-ring hidden items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold hover:opacity-95 focus-visible:outline-2 sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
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
          {CASE_STUDY_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-showcase-ink-secondary hover:text-showcase-accent hover:bg-showcase-surface-muted/70 rounded-xl px-4 py-2.5 text-base font-medium transition-colors"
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
                className="unified-nav-cta bg-showcase-accent text-editorial-accent-foreground inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
              >
                <span>Live Site</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="unified-nav-cta bg-showcase-accent text-editorial-accent-foreground inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
