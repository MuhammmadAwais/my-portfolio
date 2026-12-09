"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Monitor,
  Play,
  Send,
} from "lucide-react";
import { QuickTimePlayer } from "@/components/ui/quicktime-player";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  ABOUT_PROFILE,
  DEMO_PROJECTS,
  RESUME_DATA,
  SHOWREEL_CONFIG,
  SOCIAL_LINKS,
  TECH_STACK,
} from "@/config/portfolio-data";
import { useWindowStore } from "@/features/window-manager";

/**
 * 1-Click Executive Editorial Portfolio Mode for busy recruiters preferring a
 * classic scrollable Apple-style product layout over interactive macOS windows.
 */
export function EditorialView() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const setViewMode = useWindowStore((s) => s.setViewMode);
  const openWindow = useWindowStore((s) => s.openWindow);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let lenisInstance: {
      raf: (time: number) => void;
      destroy: () => void;
    } | null = null;

    void (async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled || !scrollRef.current || !contentRef.current) return;

      lenisInstance = new Lenis({
        wrapper: scrollRef.current,
        content: contentRef.current,
        smoothWheel: true,
        lerp: 0.1,
      });

      const onFrame = (time: number) => {
        if (cancelled) return;
        lenisInstance?.raf(time);
        rafId = window.requestAnimationFrame(onFrame);
      };
      rafId = window.requestAnimationFrame(onFrame);
    })();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const githubHref =
    SOCIAL_LINKS.find((s) => s.id === "github")?.href ??
    "https://github.com/MuhammmadAwais";
  const linkedinHref =
    SOCIAL_LINKS.find((s) => s.id === "linkedin")?.href ??
    "https://linkedin.com";

  return (
    <div
      ref={scrollRef}
      role="region"
      aria-label="Editorial Portfolio View"
      className="bg-canvas text-text-primary fixed inset-0 z-[960] overflow-y-auto"
    >
      <div ref={contentRef} className="min-h-full">
        {/* Sticky Glass Navigation Header */}
        <header className="border-divider bg-menubar sticky top-0 z-20 border-b backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-8">
            <span className="text-text-primary truncate text-sm font-semibold tracking-tight">
              Muhammad Awais Latif
            </span>

            <nav
              aria-label="Editorial sections"
              className="text-text-secondary hidden items-center gap-6 text-xs font-medium md:flex"
            >
              <a
                href="#editorial-work"
                className="hover:text-text-primary transition-colors"
              >
                Work
              </a>
              <a
                href="#editorial-stack"
                className="hover:text-text-primary transition-colors"
              >
                Skills
              </a>
              <a
                href="#editorial-experience"
                className="hover:text-text-primary transition-colors"
              >
                Experience
              </a>
              <a
                href="#editorial-contact"
                className="hover:text-text-primary transition-colors"
              >
                Contact
              </a>
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setViewMode("os")}
                className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2"
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                <span>Switch to macOS Mode</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-5xl space-y-20 px-4 py-12 sm:px-8 sm:py-16">
          {/* Hero Section */}
          <section className="space-y-6">
            <div className="border-divider bg-surface-muted text-os-accent inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-medium">
              <span>{ABOUT_PROFILE.role}</span>
            </div>

            <h1 className="text-text-primary max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
              Engineering{" "}
              <span className="font-display font-normal italic">
                intentional
              </span>{" "}
              web products &amp; interactive interfaces.
            </h1>

            <p className="text-text-secondary max-w-2xl text-base leading-relaxed sm:text-lg">
              {ABOUT_PROFILE.bio[0]}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowreelOpen(true)}
                className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2"
              >
                <Play className="size-3.5" aria-hidden="true" />
                <span>Watch Showreel ({SHOWREEL_CONFIG.durationLabel})</span>
              </button>

              <a
                href="#editorial-work"
                className="border-glass-border bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2"
              >
                <span>Explore Case Studies</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Featured Case Studies */}
          <section id="editorial-work" className="space-y-6">
            <div className="border-divider flex flex-wrap items-end justify-between gap-2 border-b pb-4">
              <div>
                <p className="text-os-accent font-mono text-xs font-medium tracking-wider uppercase">
                  Selected Work
                </p>
                <h2 className="text-text-primary mt-1 text-2xl font-semibold tracking-tight">
                  Featured Engineering Case Studies
                </h2>
              </div>
              <span className="text-text-muted font-mono text-xs">
                {DEMO_PROJECTS.length} Projects
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {DEMO_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="border-divider bg-surface shadow-window flex flex-col overflow-hidden rounded-2xl border"
                >
                  <div className="border-divider bg-surface-muted relative aspect-video w-full border-b">
                    <Image
                      src={project.posterImage}
                      alt={project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="text-text-muted flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span>{project.role}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="text-text-primary mt-1 text-lg font-semibold tracking-tight">
                        {project.shortName}
                      </h3>
                      <p className="text-text-secondary mt-1.5 text-xs leading-relaxed">
                        {project.caseStudy.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border-divider bg-surface-muted text-text-secondary rounded-md border px-2 py-0.5 text-[10.5px] font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="border-divider mt-5 flex flex-wrap items-center gap-2 border-t pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setViewMode("os");
                          openWindow(
                            "casestudy",
                            { kind: "project", slug: project.slug },
                            `${project.shortName} — Case Study`
                          );
                        }}
                        className="border-divider bg-surface-muted text-text-primary hover:bg-surface-elevated focus-visible:outline-ring rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
                      >
                        Open in OS
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Technical Stack Matrix */}
          <section id="editorial-stack" className="space-y-6">
            <div>
              <p className="text-os-accent font-mono text-xs font-medium tracking-wider uppercase">
                Capabilities
              </p>
              <h2 className="text-text-primary mt-1 text-2xl font-semibold tracking-tight">
                Technical Architecture &amp; Stack
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TECH_STACK.map((group) => (
                <div
                  key={group.category}
                  className="border-divider bg-surface rounded-2xl border p-5"
                >
                  <p className="text-terminal-green flex items-center gap-2 font-mono text-xs font-semibold">
                    <Check className="size-3.5" aria-hidden="true" />
                    <span>{group.category}</span>
                  </p>
                  <ul className="text-text-secondary mt-3 flex flex-wrap gap-1.5 text-xs">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="border-divider bg-surface-muted rounded-md border px-2 py-0.5"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Experience & Education */}
          <section id="editorial-experience" className="space-y-6">
            <div>
              <p className="text-os-accent font-mono text-xs font-medium tracking-wider uppercase">
                Background
              </p>
              <h2 className="text-text-primary mt-1 text-2xl font-semibold tracking-tight">
                Experience &amp; Engineering Philosophy
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {RESUME_DATA.experience.map((exp) => (
                <div
                  key={exp.role}
                  className="border-divider bg-surface rounded-2xl border p-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-text-primary text-sm font-semibold">
                      {exp.role}
                    </h3>
                    <span className="text-text-muted shrink-0 font-mono text-[11px] tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-os-accent mt-0.5 text-xs font-medium">
                    {exp.company}
                  </p>
                  <ul className="text-text-secondary mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Contact CTA */}
          <section
            id="editorial-contact"
            className="border-glass-highlight bg-surface shadow-window rounded-2xl border p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-lg space-y-2">
                <h2 className="text-text-primary text-2xl font-semibold tracking-tight">
                  Let&apos;s Build Something Exceptional
                </h2>
                <p className="text-text-secondary text-sm leading-relaxed">
                  Open to senior frontend engineering, design systems, and
                  full-stack AI web product collaborations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${RESUME_DATA.email}?subject=Project%20Inquiry`}
                  className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2"
                >
                  <Calendar className="size-3.5" aria-hidden="true" />
                  <span>Schedule a call</span>
                </a>
                <a
                  href={`mailto:${RESUME_DATA.email}`}
                  className="border-divider bg-surface-muted text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2"
                >
                  <Send className="size-3.5" aria-hidden="true" />
                  <span>Email me</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="border-divider bg-surface-muted text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2"
                >
                  {copied ? (
                    <>
                      <Check
                        className="text-terminal-green size-3.5"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-divider text-text-muted mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs">
              <p>
                Copyright &copy; 2026 Muhammad Awais Latif. All Rights Reserved.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>

      <QuickTimePlayer
        open={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        layoutId="showreel-editorial-player"
      />
    </div>
  );
}
