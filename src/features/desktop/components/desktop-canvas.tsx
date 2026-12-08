"use client";

import * as React from "react";
import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, FolderKanban, FileText, Monitor } from "lucide-react";
import { DEMO_PROJECTS } from "@/config/portfolio-data";
import { useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

/**
 * Full-viewport macOS Desktop workspace: centered editorial hero greeting,
 * Figma desktop shortcuts (Resume left, Project folders right), Escape-to-close
 * keyboard handler, mobile quick-launch bar, and Editorial mode overlay.
 */
export function DesktopCanvas() {
  const viewMode = useWindowStore((s) => s.viewMode);
  const openWindow = useWindowStore((s) => s.openWindow);
  const closeTopWindow = useWindowStore((s) => s.closeTopWindow);
  const setViewMode = useWindowStore((s) => s.setViewMode);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const activeEl = document.activeElement as HTMLElement | null;
      if (activeEl?.closest("[data-control-center]")) return;
      closeTopWindow();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeTopWindow]);

  return (
    <div className="relative z-10 h-dvh w-dvw overflow-hidden pt-9 pb-20 select-none">
      {/* Centered Desktop Hero Greeting */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p className="text-text-primary/85 text-lg font-light tracking-[-0.015em] sm:text-2xl md:text-[26px]">
          Hey, welcome to my
        </p>
        <h1 className="font-display text-text-primary mt-0.5 text-7xl leading-[0.94] tracking-[-0.02em] italic sm:text-8xl md:text-[106px]">
          portfolio.
        </h1>
        <p className="border-glass-border bg-window/55 text-text-secondary shadow-window mt-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] backdrop-blur-md">
          Muhammad Awais Latif · Senior Frontend &amp; AI Engineer
        </p>
      </div>

      {/* Left Desktop Shortcut: Resume.pdf */}
      <div className="absolute top-20 left-6 hidden flex-col gap-5 md:flex lg:top-24 lg:left-10">
        <button
          type="button"
          onClick={() => openWindow("resume")}
          className="hover:bg-surface-elevated/30 focus-visible:outline-ring group flex w-24 flex-col items-center gap-1.5 rounded-xl p-2 transition-colors focus-visible:outline-2 active:scale-95"
        >
          <Image
            src="/assets/apps/pdf.png"
            alt=""
            width={52}
            height={52}
            className="size-13 object-contain drop-shadow-md transition-transform duration-150 group-hover:scale-105"
          />
          <span className="bg-canvas/45 text-text-primary rounded-md px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
            Resume.pdf
          </span>
        </button>
      </div>

      {/* Right Desktop Shortcuts: Featured Project Folders */}
      <div className="absolute top-20 right-6 hidden flex-col items-end gap-4 md:flex lg:top-24 lg:right-10">
        {DEMO_PROJECTS.slice(0, 3).map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() =>
              openWindow(
                "finder",
                { kind: "project", slug: project.slug },
                `${project.shortName} — Finder`
              )
            }
            className="hover:bg-surface-elevated/30 focus-visible:outline-ring group flex w-28 flex-col items-center gap-1.5 rounded-xl p-2 transition-colors focus-visible:outline-2 active:scale-95"
          >
            <Image
              src={project.icon}
              alt=""
              width={52}
              height={52}
              className="size-13 object-contain drop-shadow-md transition-transform duration-150 group-hover:scale-105"
            />
            <span className="bg-canvas/45 text-text-primary max-w-full truncate rounded-md px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
              {project.shortName}
            </span>
          </button>
        ))}
      </div>

      {/* Temporary Compact Mobile Bar (<768px until Sub-Phase 1.3 iOS Shell) */}
      <div className="fixed inset-x-4 bottom-4 z-[910] flex items-center justify-center gap-2 md:hidden">
        <button
          type="button"
          onClick={() => openWindow("finder")}
          className="border-glass-highlight bg-dock text-text-primary shadow-dock focus-visible:outline-ring flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium backdrop-blur-2xl focus-visible:outline-2"
        >
          <FolderKanban className="size-4" aria-hidden="true" />
          Projects
        </button>
        <button
          type="button"
          onClick={() => openWindow("resume")}
          className="border-glass-highlight bg-dock text-text-primary shadow-dock focus-visible:outline-ring flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium backdrop-blur-2xl focus-visible:outline-2"
        >
          <FileText className="size-4" aria-hidden="true" />
          Resume
        </button>
      </div>

      {/* Editorial View Quick Index (Full Editorial Scroll View builds in 2.2) */}
      {viewMode === "editorial" ? (
        <section
          aria-label="Editorial Portfolio Index"
          className="bg-canvas/75 fixed inset-x-0 top-9 bottom-0 z-[930] overflow-y-auto px-4 py-8 backdrop-blur-xl sm:px-8"
        >
          <div className="border-glass-highlight bg-window shadow-window-focused mx-auto max-w-3xl rounded-2xl border p-6 backdrop-blur-2xl sm:p-8">
            <div className="border-divider flex flex-wrap items-center justify-between gap-3 border-b pb-5">
              <div>
                <p className="text-os-accent font-mono text-xs font-medium tracking-wider uppercase">
                  Editorial Index Preview
                </p>
                <h2 className="font-display text-text-primary mt-1 text-4xl italic">
                  Selected Engineering Work
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setViewMode("os")}
                className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90 focus-visible:outline-2"
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                Return to macOS Desktop
              </button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {DEMO_PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setViewMode("os");
                    openWindow(
                      "finder",
                      { kind: "project", slug: project.slug },
                      `${project.shortName} — Finder`
                    );
                  }}
                  className={cn(
                    "border-divider bg-surface-muted/70 hover:border-glass-highlight hover:bg-surface-elevated focus-visible:outline-ring group flex flex-col justify-between rounded-xl border p-4 text-left transition-colors focus-visible:outline-2"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-text-primary text-sm font-semibold">
                        {project.shortName}
                      </span>
                      <ArrowUpRight
                        className="text-text-muted group-hover:text-os-accent size-4 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-text-secondary mt-1 line-clamp-2 text-xs leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="border-divider bg-surface text-text-muted rounded-md border px-2 py-0.5 text-[10px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
