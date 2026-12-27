"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Menu,
  Monitor,
  Printer,
  X,
} from "lucide-react";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import type { MobileMenuNavItem } from "@/components/ui/fullscreen-mobile-menu";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

const FullscreenMobileMenu = dynamic(
  () =>
    import("@/components/ui/fullscreen-mobile-menu").then(
      (mod) => mod.FullscreenMobileMenu
    ),
  { ssr: false }
);

export interface LegalTocItem {
  id: string;
  number: string;
  title: string;
}

export interface LegalHighlight {
  label: string;
  value: string;
}

export interface LegalReaderProps {
  titlePrefix: string;
  titleAccent: string;
  documentLabel: string;
  summary: string;
  lastUpdated: string;
  effectiveDate: string;
  version: string;
  activePage: "privacy" | "terms";
  sections: readonly LegalTocItem[];
  highlights: readonly LegalHighlight[];
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export interface LegalSectionProps {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}

export function LegalSection({
  id,
  number,
  title,
  children,
}: LegalSectionProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      className="border-editorial-elevated scroll-mt-28 border-t py-10 outline-none first:border-t-0 first:pt-0 sm:py-12"
    >
      <div className="mb-5 flex items-baseline gap-3.5">
        <span className="text-editorial-accent-bright shrink-0 font-mono text-xs font-medium tracking-[0.14em] tabular-nums">
          {number}
        </span>
        <h2 className="text-editorial-text text-xl font-semibold tracking-[-0.025em] sm:text-[1.4rem]">
          {title}
        </h2>
      </div>
      <div className="text-editorial-text-700 max-w-[65ch] space-y-4 text-[15.5px] leading-[1.82] sm:text-base">
        {children}
      </div>
    </section>
  );
}

export function LegalCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="border-editorial-elevated bg-editorial-surface text-editorial-text rounded-md border px-1.5 py-0.5 font-mono text-[0.84em]">
      {children}
    </code>
  );
}

export function LegalList({ items }: { items: readonly React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5 pt-1">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="bg-editorial-accent-bright mt-[0.68em] size-1.5 shrink-0 rounded-full opacity-80"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DualArrowUpRight() {
  return (
    <span className="classic-arrow-swap" aria-hidden="true">
      <ArrowUpRight className="size-3.5" strokeWidth={2} />
      <ArrowUpRight className="size-3.5" strokeWidth={2} />
    </span>
  );
}

/**
 * Luxury Minimalist Swiss Editorial Legal Dossier shell for `/privacy` and `/terms`.
 * Features a sibling transparent-to-frosted 3-zone header with reading progress,
 * native CSS `scroll-target-group` scrollspy with `IntersectionObserver` fallback,
 * accessible `aria-current` synchronization, print stylesheet support, and full footer slot.
 */
export function LegalReader({
  titlePrefix,
  titleAccent,
  documentLabel,
  summary,
  lastUpdated,
  effectiveDate,
  version,
  activePage,
  sections,
  highlights,
  footer,
  children,
}: LegalReaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    sections[0]?.id ?? ""
  );
  const progressBarRef = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLElement>(null);

  const siblingDoc =
    activePage === "privacy"
      ? {
          href: "/terms",
          label: "Terms & Conditions",
          description:
            "Proprietary source-code license, evaluation scope, and acceptable use.",
        }
      : {
          href: "/privacy",
          label: "Privacy Policy",
          description:
            "Cookieless telemetry, hashed IP rate limiting, and contact data handling.",
        };

  const navItems = useMemo<readonly MobileMenuNavItem[]>(
    () => [
      { id: "home", label: "Home", href: "/" },
      { id: "work", label: "Work", href: "/#projects" },
      {
        id: "privacy",
        label: "Privacy",
        href: "/privacy",
        active: activePage === "privacy",
      },
      {
        id: "terms",
        label: "Terms",
        href: "/terms",
        active: activePage === "terms",
      },
    ],
    [activePage]
  );

  // Header elevation + zero-dependency GPU reading progress bar
  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollState = () => {
      rafId = null;
      const y = window.scrollY;
      setIsScrolled(y > 18);

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      progressBarRef.current?.style.setProperty(
        "--legal-read-progress",
        ratio.toFixed(4)
      );
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Scrollspy: IntersectionObserver tracks the active section live during scroll
  // across all browsers, while native CSS `scroll-target-group: auto` reconciles
  // the exact settled `:target-current` marker on `scrollend` in supporting browsers.
  useEffect(() => {
    const elements = sections
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));

    const supportsNative =
      typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto");

    const syncNativeTarget = () => {
      try {
        const currentLink = tocRef.current?.querySelector<HTMLAnchorElement>(
          "a.legal-toc-link:target-current"
        );
        const href = currentLink?.getAttribute("href");
        if (href?.startsWith("#")) {
          setActiveSectionId(href.slice(1));
        }
      } catch {
        // Ignore on engines without :target-current selector support
      }
    };

    if (supportsNative) {
      document.addEventListener("scrollend", syncNativeTarget, {
        passive: true,
      });
      window.addEventListener("hashchange", syncNativeTarget);
    }

    return () => {
      observer.disconnect();
      if (supportsNative) {
        document.removeEventListener("scrollend", syncNativeTarget);
        window.removeEventListener("hashchange", syncNativeTarget);
      }
    };
  }, [sections]);

  const elevated = isScrolled && !isMenuOpen;

  return (
    <div className="bg-editorial-bg text-editorial-text min-h-dvh w-full overflow-x-clip font-sans transition-colors duration-300">
      {/* Unified Sibling Editorial Navbar */}
      <header
        className={cn(
          "legal-print-hide fixed top-0 right-0 left-0 z-50 border-b transition-all duration-300",
          isMenuOpen
            ? "border-transparent bg-transparent py-6"
            : elevated
              ? "bg-editorial-overlay border-editorial-elevated/80 py-3.5 backdrop-blur-xl"
              : "border-transparent bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 sm:px-10">
          {/* Left: Unobstructed AWAIS° Wordmark */}
          <div className="flex flex-1 items-center justify-start">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Awais — Home"
              className="focus-visible:outline-ring inline-flex items-center opacity-95 transition-opacity hover:opacity-100 focus-visible:outline-2"
            >
              <BrandWordmark size="md" priority />
            </Link>
          </div>

          {/* Center: Clean Editorial + Legal Navigation */}
          <nav
            className="hidden shrink-0 md:flex"
            aria-label="Primary and legal navigation"
          >
            <ul className="flex items-center gap-7 lg:gap-9">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    data-active={item.active ? "true" : "false"}
                    aria-current={item.active ? "page" : undefined}
                    className={cn(
                      "unified-nav-link focus-visible:outline-none",
                      item.active
                        ? "text-editorial-text"
                        : "text-editorial-text-600 hover:text-editorial-text focus-visible:text-editorial-text"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Bare Theme Toggle + Awais OS Ghost Link + Matte Petrol CTA */}
          <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-2.5">
            <ThemeToggle
              variant="bare"
              className="text-editorial-text-600 hover:text-editorial-text hover:bg-editorial-elevated/60 h-9 w-9 rounded-full"
            />

            <Link
              href="/os"
              aria-label="Open Awais OS"
              className="text-editorial-text-600 hover:text-editorial-text hover:bg-editorial-elevated/60 focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2"
            >
              <Monitor className="size-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Awais OS</span>
            </Link>

            <Link
              href="/contact"
              className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover focus-visible:outline-ring hidden items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold tracking-[-0.01em] focus-visible:outline-2 sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <DualArrowUpRight />
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="text-editorial-text-700 hover:text-editorial-text hover:bg-editorial-elevated/60 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors focus:outline-none md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Left-to-Right Matte Petrol Reading Progress Hairline */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className={cn(
            "legal-progress-bar bg-editorial-accent-bright pointer-events-none absolute right-0 -bottom-px left-0 h-[2px] origin-left transition-opacity duration-300",
            elevated ? "opacity-100" : "opacity-0"
          )}
        />
      </header>

      {/* Fullscreen Architectural Mobile Menu */}
      {isMenuOpen ? (
        <FullscreenMobileMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          items={navItems}
          hideAtClass="md:hidden"
          surface="editorial"
          primaryAction={
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              <span>Let&apos;s Talk</span>
              <DualArrowUpRight />
            </Link>
          }
          footer={
            <div className="flex flex-col items-center gap-2">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-editorial-text-500 hover:text-editorial-text font-mono text-xs transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
              <Link
                href="/os"
                onClick={() => setIsMenuOpen(false)}
                className="text-editorial-text-600 hover:text-editorial-accent-bright inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                <span>Open Awais OS</span>
              </Link>
            </div>
          }
        />
      ) : null}

      <main className="legal-print-main relative mx-auto max-w-7xl px-5 pt-28 sm:px-10 sm:pt-36">
        <article className="pb-20 sm:pb-28">
          {/* Open-Air Luxury Masthead */}
          <header className="pb-12 sm:pb-16">
            {/* Document Label + Cross-Document Switcher (Always visible on mobile & desktop) */}
            <div className="legal-print-hide mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-10">
              <p className="text-editorial-text-500 font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
                {documentLabel}
              </p>

              <nav
                aria-label="Switch legal document"
                className="border-editorial-elevated inline-flex items-center gap-5 border-b pb-1.5 text-xs font-medium"
              >
                <Link
                  href="/privacy"
                  aria-current={activePage === "privacy" ? "page" : undefined}
                  className={cn(
                    "-mb-[7px] border-b-2 pb-1.5 transition-colors",
                    activePage === "privacy"
                      ? "border-editorial-accent-bright text-editorial-text"
                      : "text-editorial-text-500 hover:text-editorial-text border-transparent"
                  )}
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  aria-current={activePage === "terms" ? "page" : undefined}
                  className={cn(
                    "-mb-[7px] border-b-2 pb-1.5 transition-colors",
                    activePage === "terms"
                      ? "border-editorial-accent-bright text-editorial-text"
                      : "text-editorial-text-500 hover:text-editorial-text border-transparent"
                  )}
                >
                  Terms &amp; Conditions
                </Link>
              </nav>
            </div>

            {/* Editorial Display Heading */}
            <h1 className="text-editorial-text max-w-[18ch] font-sans text-4xl leading-[1.06] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]">
              {titlePrefix}{" "}
              <em className="font-display text-editorial-accent-bright text-[1.08em] font-normal tracking-[-0.01em] italic">
                {titleAccent}
              </em>
            </h1>

            <p className="text-editorial-text-600 mt-6 max-w-[60ch] text-base leading-[1.75] sm:text-lg">
              {summary}
            </p>

            {/* Swiss 4-Column Hairline Metadata Strip */}
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:mt-12 lg:grid-cols-4">
              <div className="border-editorial-elevated border-t pt-4">
                <dt className="text-editorial-text-500 text-xs font-normal tracking-wide">
                  Last Updated
                </dt>
                <dd className="text-editorial-text mt-1.5 text-sm font-medium">
                  {lastUpdated}
                </dd>
              </div>

              <div className="border-editorial-elevated border-t pt-4">
                <dt className="text-editorial-text-500 text-xs font-normal tracking-wide">
                  Effective &amp; Revision
                </dt>
                <dd className="text-editorial-text mt-1.5 text-sm font-medium">
                  {version} ({effectiveDate})
                </dd>
              </div>

              <div className="border-editorial-elevated border-t pt-4">
                <dt className="text-editorial-text-500 text-xs font-normal tracking-wide">
                  Operated By
                </dt>
                <dd className="text-editorial-text mt-1.5 text-sm font-medium">
                  Muhammad {SITE_CONFIG.name}
                </dd>
              </div>

              <div className="border-editorial-elevated border-t pt-4">
                <dt className="text-editorial-text-500 text-xs font-normal tracking-wide">
                  Legal Inquiries
                </dt>
                <dd className="mt-1.5 text-sm font-medium">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-editorial-accent-bright hover:text-editorial-text break-all transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </dd>
              </div>
            </dl>
          </header>

          {/* Quiet Open-Air At-a-Glance Summary Strip */}
          <section
            aria-label="Key commitments at a glance"
            className="border-editorial-elevated mb-12 border-y py-8 sm:mb-16 sm:py-9"
          >
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-10">
              {highlights.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <p className="text-editorial-accent-bright font-mono text-[11px] font-medium tracking-[0.16em] uppercase">
                    {item.label}
                  </p>
                  <p className="text-editorial-text-700 text-sm leading-[1.7]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Mobile Collapsible Table of Contents (Zero-JS Native Disclosure) */}
          <details className="legal-print-hide border-editorial-elevated bg-editorial-surface/75 group mb-10 rounded-2xl border lg:hidden">
            <summary className="text-editorial-text flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-medium select-none [&::-webkit-details-marker]:hidden">
              <span>On this page ({sections.length} clauses)</span>
              <ChevronDown
                className="text-editorial-text-500 size-4 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <nav
              aria-label="Document sections mobile"
              className="border-editorial-elevated border-t px-5 py-3"
            >
              <ol className="space-y-1">
                {sections.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-editorial-text-600 hover:text-editorial-text flex items-baseline gap-3 py-1.5 text-sm transition-colors"
                    >
                      <span className="text-editorial-text-500 font-mono text-[11px] tabular-nums">
                        {item.number}
                      </span>
                      <span>{item.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>

          {/* Asymmetric 12-Column Swiss Reader Grid */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            {/* Left Sticky Index Rail */}
            <aside className="legal-print-hide hidden lg:sticky lg:top-28 lg:col-span-4 lg:block xl:col-span-3">
              <p className="text-editorial-text-500 font-mono text-[11px] font-medium tracking-[0.18em] uppercase">
                On this page
              </p>

              <nav
                ref={tocRef}
                aria-label="Document sections"
                className="legal-toc border-editorial-elevated mt-4 border-l"
              >
                <ol className="space-y-0.5">
                  {sections.map((item) => {
                    const isCurrent = activeSectionId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          aria-current={isCurrent ? "true" : undefined}
                          className={cn(
                            "legal-toc-link text-editorial-text-600 hover:text-editorial-text focus-visible:outline-ring -ml-px flex items-baseline gap-3 border-l-2 border-transparent py-2 pl-4 text-[13.5px] leading-snug transition-colors focus-visible:outline-2",
                            isCurrent && "target-current"
                          )}
                        >
                          <span className="legal-toc-num text-editorial-text-500 shrink-0 font-mono text-[11px] tabular-nums transition-colors">
                            {item.number}
                          </span>
                          <span>{item.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              {/* Quiet Document Actions */}
              <div className="border-editorial-elevated mt-8 space-y-3 border-t pt-6">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="text-editorial-text-600 hover:text-editorial-text focus-visible:outline-ring inline-flex cursor-pointer items-center gap-2 text-xs font-medium transition-colors focus-visible:outline-2"
                >
                  <Printer className="size-3.5" aria-hidden="true" />
                  <span>Print or save PDF</span>
                </button>

                <div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                      activePage === "privacy"
                        ? "Privacy Policy & Data Request"
                        : "Terms & Licensing Inquiry"
                    )}`}
                    className="text-editorial-text-600 hover:text-editorial-text inline-flex items-center gap-2 text-xs font-medium transition-colors"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    <span>Email legal inquiry</span>
                  </a>
                </div>

                <div className="border-editorial-elevated pt-4">
                  <Link
                    href={siblingDoc.href}
                    className="group text-editorial-text hover:text-editorial-accent-bright inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                  >
                    <span>Read {siblingDoc.label}</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Open-Air Clauses Column */}
            <div className="lg:col-span-8 xl:col-span-9">
              {children}

              {/* Closing Cross-Document & Direct Contact Band */}
              <div className="legal-print-hide border-editorial-elevated mt-6 grid grid-cols-1 gap-8 border-t pt-10 sm:grid-cols-2 sm:gap-10 sm:pt-12">
                <div className="space-y-3">
                  <p className="text-editorial-text-500 font-mono text-[11px] font-medium tracking-[0.18em] uppercase">
                    Direct Correspondence
                  </p>
                  <p className="text-editorial-text-700 text-sm leading-relaxed">
                    Have a question about data handling, licensing permissions,
                    or formal engagement terms? Reach out directly for a prompt
                    written response.
                  </p>
                  <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-medium">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-editorial-accent-bright hover:text-editorial-text transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    <Link
                      href="/contact"
                      className="group text-editorial-text hover:text-editorial-accent-bright inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Contact Page</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <div className="border-editorial-elevated space-y-3 border-t pt-8 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-10">
                  <p className="text-editorial-text-500 font-mono text-[11px] font-medium tracking-[0.18em] uppercase">
                    Companion Document
                  </p>
                  <Link
                    href={siblingDoc.href}
                    className="group block space-y-1.5"
                  >
                    <span className="text-editorial-text group-hover:text-editorial-accent-bright inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.02em] transition-colors">
                      <span>{siblingDoc.label}</span>
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                    <p className="text-editorial-text-600 text-sm leading-relaxed">
                      {siblingDoc.description}
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>

      {/* Full Monumental Editorial Footer (top-level landmark, hidden when printing) */}
      {footer ? <div className="legal-print-hide">{footer}</div> : null}
    </div>
  );
}
