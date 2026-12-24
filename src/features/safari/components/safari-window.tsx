"use client";

import * as React from "react";
import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  PanelLeft,
  Plus,
  Search,
  Share,
  Shield,
} from "lucide-react";
import { DEMO_PROJECTS, getProjectBySlug } from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";
import type { PortfolioProject, WindowPayload } from "@/types";

function CaseStudyLoadingFallback() {
  return (
    <div className="space-y-4 p-8">
      <div className="bg-surface-muted h-5 w-44 animate-pulse rounded-md" />
      <div className="bg-surface-muted h-9 w-3/4 animate-pulse rounded-lg" />
      <div className="bg-surface-muted aspect-video w-full animate-pulse rounded-xl" />
    </div>
  );
}

const DynamicCaseStudyReader = dynamic(
  () => import("./case-study-reader").then((m) => m.CaseStudyReader),
  {
    ssr: false,
    loading: () => <CaseStudyLoadingFallback />,
  }
);

function initialNavFromPayload(data: WindowPayload): {
  baseData: WindowPayload;
  history: readonly (string | null)[];
  index: number;
} {
  if (data?.kind === "project") {
    return {
      baseData: data,
      history: [null, data.slug],
      index: 1,
    };
  }
  return {
    baseData: data,
    history: [null],
    index: 0,
  };
}

/**
 * macOS Safari Case Studies browser (`safari`):
 * authentic Safari address bar + working Back/Forward history, live Case Study
 * directory filtering across all flagship projects, deep-link support from
 * Finder/Desktop/Photos (`{ kind: "project", slug }`), and inline lazy-loaded
 * `CaseStudyReader` with direct links to full-page articles.
 */
export function SafariWindow() {
  const winData = useWindowStore((s) => s.windows.safari.data);
  const [query, setQuery] = useState("");
  const [isAddressFocused, setIsAddressFocused] = useState(false);
  const [navState, setNavState] = useState(() =>
    initialNavFromPayload(winData)
  );

  const effectiveNav =
    navState.baseData === winData ? navState : initialNavFromPayload(winData);

  const activeSlug = effectiveNav.history[effectiveNav.index] ?? null;
  const selectedProject: PortfolioProject | null = activeSlug
    ? (getProjectBySlug(activeSlug) ?? null)
    : null;

  const canGoBack = effectiveNav.index > 0;
  const canGoForward = effectiveNav.index < effectiveNav.history.length - 1;

  const navigateToSlug = (slug: string | null) => {
    if (slug === activeSlug) return;
    const truncated = effectiveNav.history.slice(0, effectiveNav.index + 1);
    setNavState({
      baseData: winData,
      history: [...truncated, slug],
      index: truncated.length,
    });
    setQuery("");
  };

  const goBack = () => {
    if (!canGoBack) return;
    setNavState({
      ...effectiveNav,
      index: effectiveNav.index - 1,
    });
  };

  const goForward = () => {
    if (!canGoForward) return;
    setNavState({
      ...effectiveNav,
      index: effectiveNav.index + 1,
    });
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = DEMO_PROJECTS.filter((project) => {
    if (!normalizedQuery) return true;
    return (
      project.name.toLowerCase().includes(normalizedQuery) ||
      project.shortName.toLowerCase().includes(normalizedQuery) ||
      project.tagline.toLowerCase().includes(normalizedQuery) ||
      project.role.toLowerCase().includes(normalizedQuery) ||
      project.stack.some((s) => s.toLowerCase().includes(normalizedQuery))
    );
  });

  const displayUrl = selectedProject
    ? `awais-latif.dev/projects/${selectedProject.slug}/case-study`
    : "awais-latif.dev/case-studies";

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-2">
      {/* Left Navigation Cluster */}
      <div
        className="text-text-secondary flex items-center gap-0.5"
        data-no-drag
      >
        <button
          type="button"
          onClick={() => navigateToSlug(null)}
          aria-label="Case Studies Index"
          title="Case Studies Index"
          className="hover:bg-surface-elevated/70 hover:text-text-primary focus-visible:outline-ring hidden rounded-md p-1 transition-colors focus-visible:outline-2 sm:inline-flex"
        >
          <PanelLeft className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={goBack}
          disabled={!canGoBack}
          aria-label="Back"
          className="hover:bg-surface-elevated/70 hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={goForward}
          disabled={!canGoForward}
          aria-label="Forward"
          className="hover:bg-surface-elevated/70 hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      {/* Center Unified Safari Address / Search Bar */}
      <div
        className="flex min-w-0 flex-1 items-center justify-center gap-2"
        data-no-drag
      >
        <Shield
          className="text-text-muted hidden size-3.5 shrink-0 sm:block"
          aria-hidden="true"
        />
        <div className="relative w-full max-w-md">
          {isAddressFocused || query ? (
            <Search
              className="text-text-muted pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2"
              aria-hidden="true"
            />
          ) : (
            <Lock
              className="text-text-muted pointer-events-none absolute top-1/2 left-2.5 size-3 -translate-y-1/2"
              aria-hidden="true"
            />
          )}
          <input
            type="search"
            value={isAddressFocused || query ? query : displayUrl}
            onFocus={() => setIsAddressFocused(true)}
            onBlur={() => setIsAddressFocused(false)}
            onChange={(e) => {
              setQuery(e.target.value);
              if (selectedProject) navigateToSlug(null);
            }}
            placeholder="Search case studies by project or stack…"
            aria-label="Search case studies"
            className={cn(
              "border-divider bg-surface/65 placeholder:text-text-muted focus-visible:outline-ring h-7 w-full rounded-lg border pr-3 pl-8 text-xs transition-colors focus-visible:outline-2",
              isAddressFocused || query
                ? "text-text-primary text-left"
                : "text-text-secondary text-center font-medium"
            )}
          />
        </div>
      </div>

      {/* Right Safari Toolbar Actions */}
      <div className="flex shrink-0 items-center gap-1.5" data-no-drag>
        {selectedProject ? (
          <Link
            href={`/projects/${selectedProject.slug}/case-study`}
            className="border-divider bg-surface/75 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
          >
            <span className="hidden sm:inline">Full Page</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </Link>
        ) : (
          <div
            className="text-text-secondary hidden items-center gap-1.5 sm:flex"
            aria-hidden="true"
          >
            <Share className="size-3.5 opacity-65" />
            <Plus className="size-3.5 opacity-65" />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <WindowFrame
      id="safari"
      headerContent={headerContent}
      bodyClassName={
        selectedProject
          ? "bg-window-solid/90 overflow-hidden"
          : "bg-window-solid/80 p-6 sm:p-8"
      }
    >
      {selectedProject ? (
        <DynamicCaseStudyReader
          project={selectedProject}
          otherProjects={DEMO_PROJECTS.filter(
            (p) => p.slug !== selectedProject.slug
          )}
          mode="window"
        />
      ) : (
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="border-divider flex flex-wrap items-end justify-between gap-3 border-b pb-4">
            <div>
              <p className="text-text-muted font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase">
                Engineering Monograph
              </p>
              <h3 className="text-text-primary mt-1 text-xl font-semibold tracking-[-0.025em]">
                Case Studies
              </h3>
            </div>
            <span className="text-text-muted font-mono text-[11px] tabular-nums">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "study" : "studies"}
            </span>
          </div>

          {filteredProjects.length > 0 ? (
            <ul className="divide-divider divide-y">
              {filteredProjects.map((project) => {
                const leadMetric = project.caseStudy.metrics[0];
                return (
                  <li key={project.id} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => navigateToSlug(project.slug)}
                      className="hover:bg-surface-muted/60 focus-visible:outline-ring group -mx-2.5 flex w-[calc(100%+1.25rem)] cursor-pointer items-start gap-4 rounded-xl p-2.5 text-left transition-colors focus-visible:outline-2"
                    >
                      <div className="border-divider bg-surface-muted relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border sm:w-36">
                        <Image
                          src={project.posterImage}
                          alt={project.name}
                          fill
                          loading="lazy"
                          sizes="144px"
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="text-text-muted font-mono tabular-nums">
                            {project.year}
                          </span>
                          <span className="text-text-muted">·</span>
                          <span className="text-text-secondary truncate">
                            {project.role}
                          </span>
                          {leadMetric ? (
                            <>
                              <span className="text-text-muted hidden sm:inline">
                                ·
                              </span>
                              <span className="text-os-accent hidden font-mono text-[10.5px] font-medium sm:inline">
                                {leadMetric.value} {leadMetric.label}
                              </span>
                            </>
                          ) : null}
                        </div>

                        <h4 className="text-text-primary text-sm leading-snug font-semibold tracking-[-0.01em] sm:text-[15px]">
                          {project.name}
                        </h4>

                        <p className="text-text-secondary line-clamp-2 text-xs leading-relaxed">
                          {project.tagline}
                        </p>

                        <span className="text-os-accent inline-flex items-center gap-0.5 pt-0.5 text-xs font-medium group-hover:underline">
                          <span>Read Case Study</span>
                          <ChevronRight
                            className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="py-12 text-center">
              <p className="text-text-secondary text-sm">
                No case studies match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-os-accent mt-2 text-xs font-medium hover:underline"
              >
                Show all case studies
              </button>
            </div>
          )}
        </div>
      )}
    </WindowFrame>
  );
}
