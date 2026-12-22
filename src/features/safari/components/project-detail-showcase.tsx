"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowUpRight, Expand, Pause, Play } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  FullscreenImageInspector,
  type InspectorSlide,
} from "@/features/safari/components/fullscreen-image-inspector";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import { cn } from "@/lib/utils";
import type { PortfolioProject, ProjectFeatureGroup } from "@/types";

export interface ProjectDetailShowcaseProps {
  project: PortfolioProject;
  prevProject: PortfolioProject | null;
  nextProject: PortfolioProject | null;
}

interface SlotPosition {
  wrapperClass: string;
  calloutSide: "left" | "right";
  parallaxScale: number;
}

/**
 * Unified counter-space composition presets tuned directly against the 2-line
 * staggered serif watermark (line 1 upper-right, line 2 lower-left) so every
 * feature group — whether 2, 3, or 4 prints — leaves the giant letterforms
 * breathing visibly around and between every frame.
 */
function resolveDesktopSlot(index: number, total: number): SlotPosition {
  if (total === 2) {
    const twoSlots: readonly SlotPosition[] = [
      {
        wrapperClass: "top-[13%] left-[10%] w-[31%]",
        calloutSide: "right",
        parallaxScale: 1,
      },
      {
        wrapperClass: "bottom-[13%] right-[6%] w-[31%]",
        calloutSide: "left",
        parallaxScale: -0.9,
      },
    ];
    return twoSlots[index % 2]!;
  }

  if (total === 3) {
    const threeSlots: readonly SlotPosition[] = [
      {
        wrapperClass: "top-[12%] left-[11%] w-[26%]",
        calloutSide: "right",
        parallaxScale: 0.9,
      },
      {
        wrapperClass: "top-[8%] right-[5%] w-[25%]",
        calloutSide: "left",
        parallaxScale: -0.8,
      },
      {
        wrapperClass: "bottom-[12%] left-[47%] w-[26%]",
        calloutSide: "left",
        parallaxScale: 1.1,
      },
    ];
    return threeSlots[index % 3]!;
  }

  // 4-card editorial constellation
  const fourSlots: readonly SlotPosition[] = [
    {
      wrapperClass: "top-[13%] left-[15%] w-[24%]",
      calloutSide: "right",
      parallaxScale: 0.85,
    },
    {
      wrapperClass: "top-[7%] right-[5%] w-[24%]",
      calloutSide: "left",
      parallaxScale: -0.95,
    },
    {
      wrapperClass: "bottom-[14%] left-[4%] w-[24%]",
      calloutSide: "right",
      parallaxScale: 1.05,
    },
    {
      wrapperClass: "top-[48%] left-[50%] w-[24%]",
      calloutSide: "right",
      parallaxScale: -0.75,
    },
  ];
  return fourSlots[index % 4]!;
}

/**
 * Pure 100vh zero-scroll Minimal Editorial Project Detail Showcase (`/projects/[slug]`).
 * - Unified open canvas (Warm Paper `#FAF6F2` light / Warm Charcoal `#111216` dark)
 * - Solid tone-on-tone 2-line staggered italic Instrument Serif watermark
 * - Gallery-matted prints (`.showcase-print-mat`) that stay crisp in both themes
 * - Overview = Hero Showreel print + 2 supporting gallery prints over full project name
 * - Bare top-right theme toggle, `01 / 04` counter, `↑`/`↓`/`Esc` keyboard navigation
 */
export function ProjectDetailShowcase({
  project,
  prevProject,
  nextProject,
}: ProjectDetailShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const featureGroups: readonly ProjectFeatureGroup[] = useMemo(
    () => project.caseStudy.featureGroups ?? [],
    [project.caseStudy.featureGroups]
  );

  const tabIds = useMemo(
    () => ["overview", ...featureGroups.map((g) => g.id)],
    [featureGroups]
  );

  const [activeTabId, setActiveTabId] = useState<string>("overview");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [reelIndex, setReelIndex] = useState(0);
  const [reelPaused, setReelPaused] = useState(false);

  const [inspectorState, setInspectorState] = useState<{
    open: boolean;
    slides: readonly InspectorSlide[];
    initialIndex: number;
    key: number;
  }>({ open: false, slides: [], initialIndex: 0, key: 0 });

  // Zero-re-render subtle editorial mouse parallax on right stage
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });
  const watermarkX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const watermarkY = useTransform(smoothY, [-1, 1], [-3, 3]);
  const printDriftX = useTransform(smoothX, [-1, 1], [6, -6]);
  const printDriftY = useTransform(smoothY, [-1, 1], [4, -4]);

  const handleStageMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      rawX.set(nx);
      rawY.set(ny);
    },
    [prefersReducedMotion, rawX, rawY]
  );

  const handleStageMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const walkthroughSrc = getOptimizedVideoUrl(project.walkthroughUrl);
  const posterUrl = getVideoPosterUrl(
    project.walkthroughUrl,
    project.posterImage
  );

  // Curated top screens for the Overview Hero Showreel + 2 supporting gallery prints
  const overviewSlides = useMemo<readonly InspectorSlide[]>(() => {
    const gallery = project.caseStudy.gallerySlides ?? [];
    if (gallery.length >= 3) {
      return gallery.slice(0, 3).map((s) => ({
        id: s.id,
        image: s.image,
        title: s.title,
        tag: s.tag,
        caption: s.caption,
      }));
    }
    return [
      {
        id: `${project.slug}-poster`,
        image: project.posterImage,
        title: project.name,
        tag: project.year,
        caption: project.tagline,
      },
    ];
  }, [project]);

  const supportingSlides = useMemo<readonly InspectorSlide[]>(() => {
    const gallery = project.caseStudy.gallerySlides ?? [];
    if (gallery.length >= 4) {
      return [gallery[1]!, gallery[2]!].map((s) => ({
        id: `support-${s.id}`,
        image: s.image,
        title: s.title,
        tag: s.tag,
        caption: s.caption,
      }));
    }
    return overviewSlides.slice(1, 3);
  }, [overviewSlides, project.caseStudy.gallerySlides]);

  // Auto-cycle Overview Showreel frames when no .mp4 video is attached yet
  useEffect(() => {
    if (
      activeTabId !== "overview" ||
      walkthroughSrc ||
      reelPaused ||
      prefersReducedMotion ||
      overviewSlides.length <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % overviewSlides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [
    activeTabId,
    overviewSlides.length,
    prefersReducedMotion,
    reelPaused,
    walkthroughSrc,
  ]);

  // Keyboard navigation: ArrowUp / ArrowDown across sections, Esc back to Overview
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (inspectorState.open) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHoveredCardId(null);
        setActiveTabId((prev) => {
          const idx = tabIds.indexOf(prev);
          return tabIds[(idx + 1) % tabIds.length] ?? "overview";
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHoveredCardId(null);
        setActiveTabId((prev) => {
          const idx = tabIds.indexOf(prev);
          return (
            tabIds[(idx - 1 + tabIds.length) % tabIds.length] ?? "overview"
          );
        });
      } else if (e.key === "Escape" && activeTabId !== "overview") {
        setHoveredCardId(null);
        setActiveTabId("overview");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTabId, inspectorState.open, tabIds]);

  const activeGroup = featureGroups.find((g) => g.id === activeTabId) ?? null;
  const activeTabIndex = Math.max(0, tabIds.indexOf(activeTabId));

  const bgLineOne = activeGroup
    ? activeGroup.lineOne
    : (project.caseStudy.overviewLineOne ?? project.shortName);
  const bgLineTwo = activeGroup
    ? activeGroup.lineTwo
    : (project.caseStudy.overviewLineTwo ?? "");
  const bgKey = `${bgLineOne}-${bgLineTwo}`;

  const openInspector = (
    slides: readonly InspectorSlide[],
    initialIndex: number
  ) => {
    setInspectorState((prev) => ({
      open: true,
      slides,
      initialIndex,
      key: prev.key + 1,
    }));
  };

  const activeGroupInspectorSlides = useMemo<readonly InspectorSlide[]>(() => {
    if (!activeGroup) return overviewSlides;
    return activeGroup.slides.map((s) => ({
      id: s.id,
      image: s.image,
      title: s.title,
      tag: s.calloutTag,
      caption: s.calloutNote,
    }));
  }, [activeGroup, overviewSlides]);

  const safeReelIndex =
    overviewSlides.length > 0 ? reelIndex % overviewSlides.length : 0;
  const activeReelSlide = overviewSlides[safeReelIndex];

  return (
    <div className="bg-showcase-bg text-showcase-ink relative min-h-dvh w-full transition-colors duration-300 lg:grid lg:h-dvh lg:grid-cols-[290px_1fr] lg:overflow-hidden xl:grid-cols-[330px_1fr]">
      {/* ── FLOATING TOP-RIGHT STAGE CHROME (Counter + Bare Theme Icon) ──────── */}
      <div className="fixed top-5 right-5 z-40 flex items-center gap-3 lg:top-8 lg:right-9">
        <span className="text-showcase-ink-muted hidden font-mono text-[11px] tracking-widest tabular-nums sm:inline">
          {String(activeTabIndex + 1).padStart(2, "0")} /{" "}
          {String(tabIds.length).padStart(2, "0")}
        </span>
        <ThemeToggle variant="bare" />
      </div>

      {/* ── LEFT FLOATING EDITORIAL COLUMN ───────────────────────────────────── */}
      <aside className="relative z-30 flex flex-col justify-between gap-7 px-6 py-6 sm:px-9 lg:h-dvh lg:py-9 lg:pr-2 lg:pl-11">
        {/* Top Back Navigation Mark + 2-Line Headline */}
        <div className="space-y-8">
          <div className="flex items-center">
            <Link
              href="/editorial"
              className="group text-showcase-ink-muted hover:text-showcase-ink focus-visible:outline-ring inline-flex items-center gap-2 text-xs tracking-tight transition-colors focus-visible:outline-2"
            >
              <ArrowLeft
                className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span className="font-display text-showcase-ink text-lg leading-none">
                Awais
              </span>
              <span className="text-showcase-ink-muted/70">/ Work</span>
            </Link>
          </div>

          <header>
            <h1 className="text-showcase-ink text-[30px] leading-[1.08] font-medium tracking-[-0.035em] sm:text-[34px] xl:text-[38px]">
              <span className="block">{project.shortName}</span>
              <span className="block">
                {project.caseStudy.headlineLead ?? "Interactive"}{" "}
                <em className="font-display text-showcase-accent text-[1.14em] font-normal italic">
                  {project.caseStudy.headlineItalic ?? "showcase"}
                </em>
              </span>
            </h1>
          </header>
        </div>

        {/* Middle Floating Serif Sub-Headings (Underline Active State) */}
        <nav
          aria-label="Project feature sections"
          className="flex [scrollbar-width:none] flex-row gap-5 overflow-x-auto pb-1 lg:my-auto lg:flex-col lg:gap-5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          <button
            type="button"
            onClick={() => {
              setActiveTabId("overview");
              setHoveredCardId(null);
            }}
            aria-current={activeTabId === "overview" ? "page" : undefined}
            className="group focus-visible:outline-ring shrink-0 cursor-pointer text-left focus-visible:outline-2"
          >
            <span
              className={cn(
                "font-display relative inline-block pb-0.5 text-[22px] leading-tight tracking-[-0.01em] transition-colors lg:text-[26px]",
                activeTabId === "overview"
                  ? "text-showcase-accent"
                  : "text-showcase-ink/85 group-hover:text-showcase-ink"
              )}
            >
              Overview
              <span
                aria-hidden="true"
                className={cn(
                  "bg-showcase-accent absolute right-0 bottom-0 left-0 h-[1.5px] origin-left transition-transform duration-300 ease-out",
                  activeTabId === "overview"
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-50"
                )}
              />
            </span>
            <span className="text-showcase-ink-muted mt-1 hidden max-w-[220px] text-[11.5px] leading-snug lg:block">
              Product reel &amp; snapshot
            </span>
          </button>

          {featureGroups.map((group) => {
            const isActive = activeTabId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => {
                  setActiveTabId(group.id);
                  setHoveredCardId(null);
                }}
                aria-current={isActive ? "page" : undefined}
                className="group focus-visible:outline-ring shrink-0 cursor-pointer text-left focus-visible:outline-2"
              >
                <span
                  className={cn(
                    "font-display relative inline-block pb-0.5 text-[22px] leading-tight tracking-[-0.01em] transition-colors lg:text-[26px]",
                    isActive
                      ? "text-showcase-accent"
                      : "text-showcase-ink/85 group-hover:text-showcase-ink"
                  )}
                >
                  {group.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "bg-showcase-accent absolute right-0 bottom-0 left-0 h-[1.5px] origin-left transition-transform duration-300 ease-out",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-50"
                    )}
                  />
                </span>
                <span className="text-showcase-ink-muted mt-1 hidden max-w-[225px] text-[11.5px] leading-snug lg:block">
                  {group.subtitle}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom-Left Case Study CTA + Quiet Links */}
        <div className="hidden space-y-4 lg:block">
          <Link
            href={`/projects/${project.slug}/case-study`}
            className="group focus-visible:outline-ring inline-block focus-visible:outline-2"
          >
            <span className="font-display text-showcase-ink group-hover:text-showcase-accent relative inline-flex items-center gap-1.5 pb-0.5 text-[24px] leading-tight transition-colors">
              <span>Case Study</span>
              <ArrowUpRight
                className="text-showcase-accent size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="bg-showcase-accent absolute right-0 bottom-0 left-0 h-px origin-left scale-x-45 transition-transform duration-300 group-hover:scale-x-100"
              />
            </span>
            <span className="text-showcase-ink-muted mt-0.5 block text-[11px]">
              Architecture, story &amp; outcomes
            </span>
          </Link>

          <div className="text-showcase-ink-muted flex items-center gap-4 text-[11.5px]">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-showcase-ink transition-colors"
              >
                Live ↗
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-showcase-ink transition-colors"
              >
                GitHub ↗
              </a>
            ) : null}
          </div>
        </div>
      </aside>

      {/* ── RIGHT INTERACTIVE EDITORIAL STAGE ────────────────────────────────── */}
      <main
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        className="relative flex min-h-[64dvh] flex-1 flex-col justify-center overflow-hidden px-5 pt-4 pb-24 sm:px-8 lg:h-dvh lg:min-h-0 lg:p-0"
      >
        {/* Solid Tone-on-Tone 2-Line Staggered Italic Serif Watermark */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion ? undefined : { x: watermarkX, y: watermarkY }
          }
          className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden px-4 select-none lg:px-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={bgKey}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16 }
              }
              transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-showcase-watermark flex flex-col leading-[0.76] font-normal tracking-[-0.03em] italic"
            >
              <span className="self-center pl-[14%] text-[clamp(6.8rem,18.5vw,20.5rem)] whitespace-nowrap">
                {bgLineOne}
              </span>
              {bgLineTwo ? (
                <span className="-mt-[0.06em] self-start pl-[3%] text-[clamp(7.2rem,20vw,22rem)] whitespace-nowrap">
                  {bgLineTwo}
                </span>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* STATE A: Overview Cover Composition (Hero Showreel Print + 2 Supporting Prints) */}
        <AnimatePresence mode="wait">
          {activeTabId === "overview" ? (
            <motion.section
              key="stage-overview"
              aria-label={`${project.shortName} showreel and highlights`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.32 }}
              className="relative z-10 h-full w-full"
            >
              {/* Desktop Magazine Cover Composition: Hero Reel + 2 Supporting Prints */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: printDriftX, y: printDriftY }
                }
                className="relative hidden h-full w-full lg:block"
              >
                {/* Supporting Print 01 — Upper Right Counter-Space */}
                {supportingSlides[0] ? (
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 14, scale: 0.96 }
                    }
                    animate={{
                      opacity:
                        hoveredCardId && hoveredCardId !== "ov-sup-0"
                          ? 0.38
                          : 1,
                      y: 0,
                      scale: hoveredCardId === "ov-sup-0" ? 1.04 : 1,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHoveredCardId("ov-sup-0")}
                    onMouseLeave={() => setHoveredCardId(null)}
                    className={cn(
                      "absolute top-[8%] right-[5%] w-[21%]",
                      hoveredCardId === "ov-sup-0" ? "z-40" : "z-20"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => openInspector(overviewSlides, 1)}
                      aria-label={`Inspect ${supportingSlides[0].title}`}
                      className="showcase-print-mat focus-visible:outline-ring block w-full cursor-pointer rounded-[5px] text-left transition-transform focus-visible:outline-2"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                        <Image
                          src={supportingSlides[0].image}
                          alt={supportingSlides[0].title}
                          fill
                          sizes="22vw"
                          className="object-cover object-top"
                        />
                      </div>
                    </button>
                    <span className="text-showcase-ink-muted mt-1.5 block font-mono text-[9.5px] tracking-wider uppercase">
                      Fig. 02 · {supportingSlides[0].tag}
                    </span>
                  </motion.div>
                ) : null}

                {/* Supporting Print 02 — Lower Left Counter-Space */}
                {supportingSlides[1] ? (
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 16, scale: 0.96 }
                    }
                    animate={{
                      opacity:
                        hoveredCardId && hoveredCardId !== "ov-sup-1"
                          ? 0.38
                          : 1,
                      y: 0,
                      scale: hoveredCardId === "ov-sup-1" ? 1.04 : 1,
                    }}
                    transition={{
                      duration: 0.42,
                      delay: 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHoveredCardId("ov-sup-1")}
                    onMouseLeave={() => setHoveredCardId(null)}
                    className={cn(
                      "absolute bottom-[11%] left-[4%] w-[22%]",
                      hoveredCardId === "ov-sup-1" ? "z-40" : "z-20"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => openInspector(overviewSlides, 2)}
                      aria-label={`Inspect ${supportingSlides[1].title}`}
                      className="showcase-print-mat focus-visible:outline-ring block w-full cursor-pointer rounded-[5px] text-left transition-transform focus-visible:outline-2"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                        <Image
                          src={supportingSlides[1].image}
                          alt={supportingSlides[1].title}
                          fill
                          sizes="23vw"
                          className="object-cover object-top"
                        />
                      </div>
                    </button>
                    <span className="text-showcase-ink-muted mt-1.5 block font-mono text-[9.5px] tracking-wider uppercase">
                      Fig. 03 · {supportingSlides[1].tag}
                    </span>
                  </motion.div>
                ) : null}

                {/* Primary Hero Showreel Print — Centered Over Counter-Space (Leaves Both Watermark Words Visible) */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14, scale: 0.97 }
                  }
                  animate={{
                    opacity:
                      hoveredCardId && hoveredCardId !== "ov-hero" ? 0.55 : 1,
                    y: 0,
                    scale: 1,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredCardId("ov-hero")}
                  onMouseLeave={() => setHoveredCardId(null)}
                  className="absolute top-[26%] left-[24%] z-30 w-[46%]"
                >
                  <div className="group showcase-print-mat rounded-[6px]">
                    <div className="relative aspect-video w-full overflow-hidden rounded-[3px]">
                      {walkthroughSrc ? (
                        <video
                          src={walkthroughSrc}
                          poster={posterUrl}
                          controls
                          playsInline
                          className="h-full w-full object-cover"
                        >
                          {project.walkthroughCaptionsUrl ? (
                            <track
                              kind="captions"
                              src={project.walkthroughCaptionsUrl}
                              srcLang="en"
                              label="English"
                            />
                          ) : null}
                        </video>
                      ) : activeReelSlide ? (
                        <div className="relative h-full w-full overflow-hidden">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeReelSlide.id}
                              initial={
                                prefersReducedMotion
                                  ? { opacity: 1 }
                                  : { opacity: 0 }
                              }
                              animate={{ opacity: 1 }}
                              exit={
                                prefersReducedMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0 }
                              }
                              transition={{ duration: 0.55 }}
                              className="relative h-full w-full"
                            >
                              <Image
                                src={activeReelSlide.image}
                                alt={activeReelSlide.title}
                                fill
                                priority
                                sizes="48vw"
                                className={cn(
                                  "object-cover object-top",
                                  !reelPaused && "animate-showcase-ken-burns"
                                )}
                              />
                            </motion.div>
                          </AnimatePresence>

                          <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                            <button
                              type="button"
                              onClick={() => setReelPaused((p) => !p)}
                              aria-label={
                                reelPaused ? "Resume reel" : "Pause reel"
                              }
                              className="border-showcase-border bg-showcase-surface/90 text-showcase-ink hover:border-showcase-accent flex size-7 items-center justify-center rounded-full border backdrop-blur-md transition-colors"
                            >
                              {reelPaused ? (
                                <Play className="size-3" aria-hidden="true" />
                              ) : (
                                <Pause className="size-3" aria-hidden="true" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openInspector(overviewSlides, safeReelIndex)
                              }
                              aria-label="Inspect showreel fullscreen"
                              className="border-showcase-border bg-showcase-surface/90 text-showcase-ink hover:border-showcase-accent flex size-7 items-center justify-center rounded-full border backdrop-blur-md transition-colors"
                            >
                              <Expand className="size-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Minimal Editorial Caption + Hairline Reel Ticks */}
                  {activeReelSlide ? (
                    <div className="mt-2 flex items-center justify-between gap-3 px-0.5">
                      <span className="text-showcase-ink-muted truncate font-mono text-[10px] tracking-wider uppercase">
                        Fig. 01 · {activeReelSlide.title}
                      </span>
                      {!walkthroughSrc ? (
                        <div className="flex shrink-0 items-center gap-1.5">
                          {overviewSlides.map((slide, idx) => (
                            <button
                              key={slide.id}
                              type="button"
                              onClick={() => setReelIndex(idx)}
                              aria-label={`Jump to ${slide.title}`}
                              className={cn(
                                "h-[2px] cursor-pointer transition-all",
                                idx === safeReelIndex
                                  ? "bg-showcase-accent w-6"
                                  : "bg-showcase-border hover:bg-showcase-ink-muted w-2.5"
                              )}
                            />
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </motion.div>
              </motion.div>

              {/* Mobile Overview Reel */}
              <div className="mx-auto w-full max-w-xl space-y-3 lg:hidden">
                <div className="showcase-print-mat rounded-[6px]">
                  <div className="relative aspect-video w-full overflow-hidden rounded-[3px]">
                    {walkthroughSrc ? (
                      <video
                        src={walkthroughSrc}
                        poster={posterUrl}
                        controls
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : activeReelSlide ? (
                      <Image
                        src={activeReelSlide.image}
                        alt={activeReelSlide.title}
                        fill
                        priority
                        sizes="92vw"
                        className="object-cover object-top"
                      />
                    ) : null}
                  </div>
                </div>
                {activeReelSlide ? (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-showcase-ink-muted truncate font-mono text-[10.5px] uppercase">
                      Fig. 01 · {activeReelSlide.title}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openInspector(overviewSlides, safeReelIndex)
                      }
                      className="text-showcase-accent inline-flex items-center gap-1 text-xs font-medium"
                    >
                      <Expand className="size-3" aria-hidden="true" />
                      <span>Zoom</span>
                    </button>
                  </div>
                ) : null}
              </div>
            </motion.section>
          ) : activeGroup ? (
            /* STATE B: Unified Counter-Space Feature Prints + Hover Hairline Callout */
            <motion.section
              key={`stage-${activeGroup.id}`}
              aria-label={`${activeGroup.label} interface gallery`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="relative z-10 h-full w-full"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: printDriftX, y: printDriftY }
                }
                className="relative hidden h-full w-full lg:block"
              >
                {activeGroup.slides.map((slide, idx) => {
                  const slot = resolveDesktopSlot(
                    idx,
                    activeGroup.slides.length
                  );
                  const isHovered = hoveredCardId === slide.id;
                  const isDimmed =
                    hoveredCardId !== null && hoveredCardId !== slide.id;

                  return (
                    <motion.div
                      key={slide.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 18, scale: 0.96 }
                      }
                      animate={{
                        opacity: isDimmed ? 0.34 : 1,
                        y: 0,
                        scale: isHovered ? 1.04 : 1,
                      }}
                      transition={{
                        duration: 0.38,
                        delay: isDimmed || isHovered ? 0 : idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setHoveredCardId(slide.id)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      className={cn(
                        "absolute",
                        slot.wrapperClass,
                        isHovered ? "z-40" : "z-20"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          openInspector(activeGroupInspectorSlides, idx)
                        }
                        onFocus={() => setHoveredCardId(slide.id)}
                        onBlur={() => setHoveredCardId(null)}
                        aria-label={`Inspect ${slide.title} fullscreen`}
                        className="showcase-print-mat focus-visible:outline-ring block w-full cursor-pointer rounded-[5px] text-left transition-colors focus-visible:outline-2"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            sizes="30vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </button>

                      {/* Quiet Editorial Figure Index */}
                      <span className="text-showcase-ink-muted mt-1.5 block font-mono text-[9.5px] tracking-wider uppercase">
                        Fig. {String(idx + 1).padStart(2, "0")} ·{" "}
                        {slide.calloutTag}
                      </span>

                      {/* Architectural Hover Hairline Callout Bar */}
                      <div
                        aria-hidden={!isHovered}
                        className={cn(
                          "pointer-events-none absolute top-[45%] z-50 flex -translate-y-1/2 items-center transition-opacity duration-200",
                          slot.calloutSide === "right"
                            ? "left-full flex-row"
                            : "right-full flex-row-reverse",
                          isHovered ? "opacity-100" : "opacity-0"
                        )}
                      >
                        <span
                          className={cn(
                            "bg-showcase-accent ring-showcase-bg size-1.5 shrink-0 rounded-full ring-2 transition-transform duration-200",
                            slot.calloutSide === "right"
                              ? "-ml-[3px]"
                              : "-mr-[3px]",
                            isHovered ? "scale-100" : "scale-0"
                          )}
                        />
                        <span
                          className={cn(
                            "bg-showcase-accent h-px w-8 shrink-0 transition-transform duration-300 ease-out xl:w-11",
                            slot.calloutSide === "right"
                              ? "origin-left"
                              : "origin-right",
                            isHovered ? "scale-x-100" : "scale-x-0"
                          )}
                        />
                        <div
                          className={cn(
                            "border-showcase-border bg-showcase-surface/96 showcase-card-frame w-52 rounded-[6px] border px-3.5 py-2.5 backdrop-blur-xl transition-all duration-300 xl:w-60",
                            isHovered
                              ? "translate-x-0 opacity-100"
                              : slot.calloutSide === "right"
                                ? "-translate-x-2 opacity-0"
                                : "translate-x-2 opacity-0"
                          )}
                        >
                          <span className="text-showcase-accent block font-mono text-[10px] font-semibold tracking-wider uppercase">
                            {slide.calloutTag}
                          </span>
                          <p className="text-showcase-ink mt-0.5 text-xs font-semibold">
                            {slide.title}
                          </p>
                          <p className="text-showcase-ink-secondary mt-1 text-[11px] leading-relaxed">
                            {slide.calloutNote}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Mobile / Tablet Compact Staggered Gallery */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
                {activeGroup.slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() =>
                      openInspector(activeGroupInspectorSlides, idx)
                    }
                    className={cn(
                      "showcase-print-mat rounded-[6px] text-left transition-transform active:scale-[0.99]",
                      idx % 2 === 1 && "sm:mt-6"
                    )}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        sizes="(max-width: 640px) 92vw, 46vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="px-2 pt-2.5 pb-1.5">
                      <span className="text-showcase-accent font-mono text-[10px] font-semibold tracking-wider uppercase">
                        Fig. {String(idx + 1).padStart(2, "0")} ·{" "}
                        {slide.calloutTag}
                      </span>
                      <p className="text-showcase-ink mt-0.5 text-sm font-semibold">
                        {slide.title}
                      </p>
                      <p className="text-showcase-ink-secondary mt-1 text-xs leading-relaxed">
                        {slide.calloutNote}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.section>
          ) : null}
        </AnimatePresence>

        {/* Quiet Bottom-Right Project Switcher (Prev · Next, kept clear of bottom edge) */}
        <div className="text-showcase-ink-muted pointer-events-auto absolute right-9 bottom-7 z-30 hidden items-center gap-3 text-xs lg:flex">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="hover:text-showcase-ink transition-colors"
            >
              ← {prevProject.shortName}
            </Link>
          ) : null}
          {prevProject && nextProject ? (
            <span className="opacity-40">·</span>
          ) : null}
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="hover:text-showcase-ink transition-colors"
            >
              {nextProject.shortName} →
            </Link>
          ) : null}
        </div>
      </main>

      {/* Mobile Sticky Bottom Bar -> Case Study */}
      <div className="border-showcase-border bg-showcase-bg/92 fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t px-5 py-3 backdrop-blur-xl lg:hidden">
        <span className="text-showcase-ink-muted text-xs">
          Architecture, story &amp; outcomes
        </span>
        <Link
          href={`/projects/${project.slug}/case-study`}
          className="font-display text-showcase-accent inline-flex items-center gap-1 text-lg underline underline-offset-4"
        >
          <span>Case Study</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Fullscreen Image Inspector */}
      <FullscreenImageInspector
        key={inspectorState.key}
        isOpen={inspectorState.open}
        projectName={project.shortName}
        slides={inspectorState.slides}
        initialIndex={inspectorState.initialIndex}
        onClose={() => setInspectorState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
