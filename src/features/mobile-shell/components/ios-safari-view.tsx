"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Copy as CopyTabs,
  ExternalLink,
  FileText,
  Globe,
  Lock,
  Plus,
  ScrollText,
  Search,
  Share,
  X,
} from "lucide-react";
import { DEMO_PROJECTS, getProjectBySlug } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { IosNavBar } from "@/features/mobile-shell/components/ios-ui";
import { APPLE_SPRING } from "@/features/window-manager";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types";

const DynamicCaseStudyReader = dynamic(
  () => import("@/features/safari").then((m) => m.CaseStudyReader),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-4 p-5">
        <div className="bg-surface-muted h-4 w-32 animate-pulse rounded" />
        <div className="bg-surface-muted h-7 w-4/5 animate-pulse rounded-lg" />
        <div className="bg-surface-muted aspect-video w-full animate-pulse rounded-xl" />
      </div>
    ),
  }
);

interface SafariTabState {
  id: string;
  history: readonly (string | null)[];
  index: number;
}

function makeInitialTabs(initialSlug?: string | null): {
  tabs: SafariTabState[];
  activeTabId: string;
} {
  if (initialSlug) {
    return {
      tabs: [
        {
          id: "tab-1",
          history: [null, initialSlug],
          index: 1,
        },
      ],
      activeTabId: "tab-1",
    };
  }
  return {
    tabs: [
      {
        id: "tab-1",
        history: [null],
        index: 0,
      },
    ],
    activeTabId: "tab-1",
  };
}

export interface IosSafariViewProps {
  initialSlug?: string | null;
  onOpenResume?: () => void;
  onClose: () => void;
}

/**
 * 100% functional mobile iOS Safari Case Studies browser:
 * - Replaces legacy blog posts with all 5 real engineering Case Studies
 * - Renders inline lazy-loaded CaseStudyReader + "Full Page" external link
 * - Every bottom Safari control works: live URL/Search bar, per-tab Back/Forward
 *   history, native Share/Copy Link, Bookmarks/Reading List drawer, and visual
 *   multi-tab Switcher (+ New Tab, switch, close).
 */
export function IosSafariView({
  initialSlug,
  onOpenResume,
  onClose,
}: IosSafariViewProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [session, setSession] = useState(() => makeInitialTabs(initialSlug));
  const [tabCounter, setTabCounter] = useState(2);
  const [query, setQuery] = useState("");
  const [urlFocused, setUrlFocused] = useState(false);
  const [drawer, setDrawer] = useState<"bookmarks" | "tabs" | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const activeTab =
    session.tabs.find((t) => t.id === session.activeTabId) ?? session.tabs[0]!;
  const activeSlug = activeTab.history[activeTab.index] ?? null;
  const selectedProject: PortfolioProject | null = activeSlug
    ? (getProjectBySlug(activeSlug) ?? null)
    : null;

  const canGoBack = activeTab.index > 0;
  const canGoForward = activeTab.index < activeTab.history.length - 1;

  const updateActiveTab = (
    updater: (tab: SafariTabState) => SafariTabState
  ) => {
    setSession((prev) => ({
      ...prev,
      tabs: prev.tabs.map((t) => (t.id === prev.activeTabId ? updater(t) : t)),
    }));
  };

  const navigateToSlug = (slug: string | null) => {
    if (slug === activeSlug) {
      setDrawer(null);
      return;
    }
    updateActiveTab((tab) => {
      const truncated = tab.history.slice(0, tab.index + 1);
      return {
        ...tab,
        history: [...truncated, slug],
        index: truncated.length,
      };
    });
    setQuery("");
    setUrlFocused(false);
    setDrawer(null);
  };

  const goBack = () => {
    if (!canGoBack) return;
    updateActiveTab((tab) => ({ ...tab, index: tab.index - 1 }));
  };

  const goForward = () => {
    if (!canGoForward) return;
    updateActiveTab((tab) => ({ ...tab, index: tab.index + 1 }));
  };

  const openNewTab = () => {
    const nextId = `tab-${tabCounter}`;
    setTabCounter((c) => c + 1);
    setSession((prev) => ({
      tabs: [...prev.tabs, { id: nextId, history: [null], index: 0 }],
      activeTabId: nextId,
    }));
    setQuery("");
    setDrawer(null);
  };

  const closeTab = (tabId: string) => {
    setSession((prev) => {
      if (prev.tabs.length <= 1) {
        return {
          tabs: [{ id: prev.tabs[0]!.id, history: [null], index: 0 }],
          activeTabId: prev.tabs[0]!.id,
        };
      }
      const remaining = prev.tabs.filter((t) => t.id !== tabId);
      const nextActive =
        prev.activeTabId === tabId
          ? (remaining[remaining.length - 1]?.id ?? remaining[0]!.id)
          : prev.activeTabId;
      return { tabs: remaining, activeTabId: nextActive };
    });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 1800);
  };

  const displayUrl = selectedProject
    ? `awais-latif.dev/projects/${selectedProject.slug}`
    : "awais-latif.dev/case-studies";

  const fullShareUrl = selectedProject
    ? `${SITE_CONFIG.url}/projects/${selectedProject.slug}/case-study`
    : `${SITE_CONFIG.url}/#projects`;

  const handleShare = async () => {
    const shareTitle = selectedProject
      ? `${selectedProject.name} — Case Study`
      : "Awais Latif — Engineering Case Studies";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url: fullShareUrl });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(fullShareUrl);
      showToast("Link copied to clipboard");
    } catch {
      showToast(displayUrl);
    }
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

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toLowerCase();
    if (!cleaned) {
      navigateToSlug(null);
      return;
    }
    const exactMatch = DEMO_PROJECTS.find(
      (p) =>
        p.slug === cleaned ||
        p.shortName.toLowerCase() === cleaned ||
        p.name.toLowerCase().includes(cleaned)
    );
    if (exactMatch) {
      navigateToSlug(exactMatch.slug);
    } else if (selectedProject) {
      // Drop back to filtered directory view
      updateActiveTab((tab) => {
        const truncated = tab.history.slice(0, tab.index + 1);
        return {
          ...tab,
          history: [...truncated, null],
          index: truncated.length,
        };
      });
      setUrlFocused(false);
    }
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        <IosNavBar
          title={selectedProject ? selectedProject.shortName : "Case Studies"}
          backLabel={selectedProject ? "Back" : "Home"}
          onBack={selectedProject ? () => navigateToSlug(null) : onClose}
          right={
            selectedProject ? (
              <Link
                href={`/projects/${selectedProject.slug}/case-study`}
                className="text-os-accent inline-flex shrink-0 items-center gap-0.5 rounded-lg px-1 py-1 text-[14px] font-medium active:opacity-60"
              >
                <span>Full</span>
                <ArrowUpRight
                  className="size-3.5 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            ) : null
          }
        />

        {/* Scrollable Safari Web Content */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {selectedProject ? (
            <DynamicCaseStudyReader
              project={selectedProject}
              otherProjects={DEMO_PROJECTS.filter(
                (p) => p.slug !== selectedProject.slug
              )}
              mode="window"
            />
          ) : (
            <div className="space-y-5 px-5 pt-4 pb-8">
              <div className="border-divider border-b pb-3.5">
                <p className="text-text-muted font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase">
                  Engineering Monograph
                </p>
                <h3 className="text-text-primary mt-1 text-[22px] leading-tight font-bold tracking-[-0.02em]">
                  Case Studies
                </h3>
                <p className="text-text-secondary mt-1 text-[13px] leading-relaxed">
                  Architecture breakdowns, production trade-offs, and shipped
                  systems across {DEMO_PROJECTS.length} flagship builds.
                </p>
              </div>

              {filteredProjects.length > 0 ? (
                <ul className="divide-divider divide-y">
                  {filteredProjects.map((project) => {
                    const leadMetric = project.caseStudy.metrics[0];
                    return (
                      <li key={project.id} className="py-4 first:pt-1">
                        <button
                          type="button"
                          onClick={() => navigateToSlug(project.slug)}
                          className="focus-visible:outline-ring group flex w-full items-start gap-3.5 rounded-xl text-left focus-visible:outline-2 active:opacity-70"
                        >
                          <div className="border-divider bg-surface-muted relative h-[78px] w-[108px] shrink-0 overflow-hidden rounded-[10px] border">
                            <Image
                              src={project.posterImage}
                              alt={project.name}
                              fill
                              loading="lazy"
                              sizes="108px"
                              className="object-cover object-top"
                            />
                          </div>

                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                              <span className="text-text-muted font-mono tabular-nums">
                                {project.year}
                              </span>
                              {leadMetric ? (
                                <>
                                  <span className="text-text-muted">·</span>
                                  <span className="text-os-accent font-mono text-[10.5px] font-medium">
                                    {leadMetric.value} {leadMetric.label}
                                  </span>
                                </>
                              ) : null}
                            </div>

                            <h4 className="text-text-primary text-[15px] leading-snug font-semibold tracking-[-0.01em]">
                              {project.name}
                            </h4>

                            <p className="text-text-secondary line-clamp-2 text-[12.5px] leading-snug">
                              {project.tagline}
                            </p>

                            <span className="text-os-accent inline-flex items-center gap-0.5 pt-0.5 text-[12px] font-medium">
                              <span>Read Case Study</span>
                              <ChevronRight
                                className="size-3.5"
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
                  <p className="text-text-secondary text-[14px]">
                    No case studies match &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-os-accent mt-2 text-[13px] font-medium"
                  >
                    Show all {DEMO_PROJECTS.length} case studies
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Share / Copy Feedback Toast */}
        <AnimatePresence>
          {toast ? (
            <m.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="quicktime-hud pointer-events-none absolute bottom-[114px] left-1/2 z-20 -translate-x-1/2 rounded-full px-4 py-1.5 text-[12px] font-medium whitespace-nowrap"
            >
              {toast}
            </m.div>
          ) : null}
        </AnimatePresence>

        {/* Bookmarks / Reading List & Multi-Tab Switcher Drawers */}
        <AnimatePresence>
          {drawer ? (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(null)}
              className="bg-foreground/30 dark:bg-canvas/55 absolute inset-0 z-30 flex items-end backdrop-blur-sm"
            >
              <m.div
                initial={prefersReducedMotion ? { opacity: 0 } : { y: "100%" }}
                animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { y: "100%" }}
                transition={
                  prefersReducedMotion ? { duration: 0.14 } : APPLE_SPRING
                }
                onClick={(e) => e.stopPropagation()}
                className="border-divider bg-window-solid text-text-primary shadow-window-focused max-h-[72%] w-full overflow-y-auto rounded-t-[24px] border-t px-4 pt-3 pb-9"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-[16px] font-semibold">
                    {drawer === "bookmarks"
                      ? "Bookmarks & Reading List"
                      : `Open Tabs (${session.tabs.length})`}
                  </h4>
                  <div className="flex items-center gap-2">
                    {drawer === "tabs" ? (
                      <button
                        type="button"
                        onClick={openNewTab}
                        aria-label="New tab"
                        className="bg-os-accent text-os-accent-foreground inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-semibold"
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                        <span>New</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setDrawer(null)}
                      aria-label="Close drawer"
                      className="bg-surface-muted text-text-secondary flex size-7 items-center justify-center rounded-full"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {drawer === "bookmarks" ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-text-muted mb-1.5 text-[11px] font-semibold tracking-wider uppercase">
                        Flagship Case Studies
                      </p>
                      <div className="divide-divider border-divider bg-surface-muted/60 divide-y rounded-2xl border">
                        {DEMO_PROJECTS.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => navigateToSlug(project.slug)}
                            className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left active:opacity-70"
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <Image
                                src={project.icon}
                                alt=""
                                width={22}
                                height={22}
                                className="size-5.5 shrink-0 object-contain"
                              />
                              <span className="min-w-0">
                                <span className="text-text-primary block truncate text-[13.5px] font-medium">
                                  {project.shortName}
                                </span>
                                <span className="text-text-muted block truncate text-[11px]">
                                  {project.role} · {project.year}
                                </span>
                              </span>
                            </span>
                            <ChevronRight
                              className="text-text-muted size-4 shrink-0"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-text-muted mb-1.5 text-[11px] font-semibold tracking-wider uppercase">
                        Quick Links
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setDrawer(null);
                            router.push("/");
                          }}
                          className="border-divider bg-surface-muted/60 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[12.5px] font-medium"
                        >
                          <ScrollText
                            className="text-os-accent size-4"
                            aria-hidden="true"
                          />
                          <span>Portfolio View</span>
                        </button>

                        {onOpenResume ? (
                          <button
                            type="button"
                            onClick={() => {
                              setDrawer(null);
                              onOpenResume();
                            }}
                            className="border-divider bg-surface-muted/60 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[12.5px] font-medium"
                          >
                            <FileText
                              className="text-os-danger size-4"
                              aria-hidden="true"
                            />
                            <span>Resume.pdf</span>
                          </button>
                        ) : null}

                        <a
                          href={SITE_CONFIG.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-divider bg-surface-muted/60 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[12.5px] font-medium"
                        >
                          <Globe
                            className="text-text-secondary size-4"
                            aria-hidden="true"
                          />
                          <span>GitHub</span>
                          <ExternalLink
                            className="text-text-muted ml-auto size-3"
                            aria-hidden="true"
                          />
                        </a>

                        <a
                          href={SITE_CONFIG.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-divider bg-surface-muted/60 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[12.5px] font-medium"
                        >
                          <Globe
                            className="text-os-accent size-4"
                            aria-hidden="true"
                          />
                          <span>LinkedIn</span>
                          <ExternalLink
                            className="text-text-muted ml-auto size-3"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    {session.tabs.map((tab) => {
                      const slug = tab.history[tab.index] ?? null;
                      const proj = slug ? getProjectBySlug(slug) : null;
                      const isCurrent = tab.id === session.activeTabId;
                      return (
                        <div
                          key={tab.id}
                          className={cn(
                            "bg-surface-muted relative overflow-hidden rounded-2xl border transition-all",
                            isCurrent
                              ? "border-os-accent ring-os-accent/25 ring-2"
                              : "border-divider"
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSession((prev) => ({
                                ...prev,
                                activeTabId: tab.id,
                              }));
                              setDrawer(null);
                            }}
                            className="block w-full text-left"
                          >
                            <div className="bg-surface relative aspect-[16/10] w-full overflow-hidden">
                              {proj ? (
                                <Image
                                  src={proj.posterImage}
                                  alt={proj.shortName}
                                  fill
                                  loading="lazy"
                                  sizes="180px"
                                  className="object-cover object-top"
                                />
                              ) : (
                                <div className="flex h-full flex-col items-center justify-center gap-1 p-3 text-center">
                                  <Globe
                                    className="text-os-accent size-6"
                                    aria-hidden="true"
                                  />
                                  <span className="text-text-muted font-mono text-[10px]">
                                    case-studies
                                  </span>
                                </div>
                              )}
                            </div>
                            <div className="px-2.5 py-2">
                              <p className="text-text-primary truncate text-[12px] font-semibold">
                                {proj ? proj.shortName : "Case Studies"}
                              </p>
                              <p className="text-text-muted truncate font-mono text-[10px]">
                                {proj
                                  ? proj.year
                                  : `${DEMO_PROJECTS.length} builds`}
                              </p>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => closeTab(tab.id)}
                            aria-label={`Close ${proj ? proj.shortName : "Case Studies"} tab`}
                            className="bg-window-solid/85 text-text-secondary absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full backdrop-blur-md"
                          >
                            <X className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </m.div>
            </m.div>
          ) : null}
        </AnimatePresence>

        {/* 100% Functional Authentic iOS Safari Bottom Address & Control Bar */}
        <div className="border-divider bg-window-solid/95 flex h-[108px] shrink-0 flex-col gap-2.5 border-t px-3 pt-2 pb-5 backdrop-blur-xl">
          <form
            onSubmit={handleUrlSubmit}
            className="bg-surface-muted flex h-[40px] items-center gap-2 rounded-[13px] px-3 shadow-xs"
          >
            {urlFocused ? (
              <Search
                className="text-text-muted size-4 shrink-0"
                aria-hidden="true"
              />
            ) : (
              <Lock
                className="text-text-muted size-3.5 shrink-0"
                aria-hidden="true"
              />
            )}

            <input
              type="search"
              value={urlFocused ? query : query || displayUrl}
              onFocus={() => setUrlFocused(true)}
              onBlur={() => setUrlFocused(false)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search case studies or stack…"
              aria-label="Safari address and case study search"
              className={cn(
                "text-text-primary placeholder:text-text-muted min-w-0 flex-1 bg-transparent text-[14px] outline-none",
                !urlFocused && !query && "text-center font-medium"
              )}
            />

            {query ? (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-text-muted hover:text-text-primary flex size-5 items-center justify-center rounded-full"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </form>

          <div className="flex items-center justify-between px-4">
            <button
              type="button"
              onClick={goBack}
              disabled={!canGoBack}
              aria-label="Back"
              className="text-os-accent disabled:text-text-muted flex size-8 items-center justify-center rounded-lg active:opacity-60 disabled:opacity-35"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goForward}
              disabled={!canGoForward}
              aria-label="Forward"
              className="text-os-accent disabled:text-text-muted flex size-8 items-center justify-center rounded-lg active:opacity-60 disabled:opacity-35"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => void handleShare()}
              aria-label="Share current page"
              className="text-os-accent flex size-8 items-center justify-center rounded-lg active:opacity-60"
            >
              <Share className="size-5.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setDrawer((cur) => (cur === "bookmarks" ? null : "bookmarks"))
              }
              aria-label="Open Bookmarks and Reading List"
              aria-expanded={drawer === "bookmarks"}
              className="text-os-accent flex size-8 items-center justify-center rounded-lg active:opacity-60"
            >
              <BookOpen className="size-5.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setDrawer((cur) => (cur === "tabs" ? null : "tabs"))
              }
              aria-label={`Open Tabs (${session.tabs.length})`}
              aria-expanded={drawer === "tabs"}
              className="text-os-accent relative flex size-8 items-center justify-center rounded-lg active:opacity-60"
            >
              <CopyTabs className="size-5.5" aria-hidden="true" />
              {session.tabs.length > 1 ? (
                <span className="bg-os-accent text-os-accent-foreground absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full font-mono text-[9.5px] font-bold">
                  {session.tabs.length}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
