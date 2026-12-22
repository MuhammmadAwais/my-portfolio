"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Expand,
  ExternalLink,
  Pause,
  Play,
} from "lucide-react";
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
import type {
  FeatureShowcaseImage,
  PortfolioProject,
  ProjectFeatureGroup,
} from "@/types";

export interface ProjectDetailShowcaseProps {
  project: PortfolioProject;
  nextProject: PortfolioProject | null;
}

interface SlotPosition {
  wrapperClass: string;
  calloutSide: "left" | "right";
}

/**
 * Curated non-overlapping desktop scatter coordinates tailored to exact slide
 * counts (2, 3, or 4) so screenshots float cleanly over the giant italic serif
 * typography without clipping or colliding.
 */
function resolveDesktopSlot(
  index: number,
  total: number,
  slide: FeatureShowcaseImage
): SlotPosition {
  if (total === 2) {
    const twoSlots: readonly SlotPosition[] = [
      { wrapperClass: "top-[14%] left-[7%] w-[44%]", calloutSide: "right" },
      { wrapperClass: "bottom-[12%] right-[6%] w-[44%]", calloutSide: "left" },
    ];
    return twoSlots[index % 2]!;
  }

  if (total === 3) {
    const threeSlots: readonly SlotPosition[] = [
      { wrapperClass: "top-[24%] left-[7%] w-[38%]", calloutSide: "right" },
      { wrapperClass: "top-[8%] right-[6%] w-[35%]", calloutSide: "left" },
      { wrapperClass: "bottom-[8%] right-[13%] w-[36%]", calloutSide: "left" },
    ];
    return threeSlots[index % 3]!;
  }

  // 4-card scattered editorial constellation (matches reference sketch 1)
  const fourSlots: readonly SlotPosition[] = [
    { wrapperClass: "top-[26%] left-[12%] w-[34%]", calloutSide: "right" },
    { wrapperClass: "top-[6%] right-[7%] w-[32%]", calloutSide: "left" },
    { wrapperClass: "bottom-[7%] left-[7%] w-[33%]", calloutSide: "right" },
    { wrapperClass: "top-[47%] right-[4%] w-[33%]", calloutSide: "left" },
  ];
  const fallback = fourSlots[index % 4]!;
  return {
    wrapperClass: fallback.wrapperClass,
    calloutSide: slide.calloutSide ?? fallback.calloutSide,
  };
}

/**
 * Pure 100vh zero-scroll Editorial Project Detail Showcase (`/projects/[slug]`).
 * - Left Rail: Editorial 2-line heading with italic accent, floating feature
 *   sub-headings (`00 · Overview & Showreel` + feature groups), and bottom-left
 *   link to the dedicated Classic Case Study (`/projects/[slug]/case-study`).
 * - Right Stage: Massive italic Instrument Serif background typography; opens
 *   on a framed Showreel by default and shifts to scattered interactive screens
 *   with animated architectural hairline callout bars on hover and Fullscreen
 *   Image Inspector on click.
 */
export function ProjectDetailShowcase({
  project,
  nextProject,
}: ProjectDetailShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const featureGroups: readonly ProjectFeatureGroup[] = useMemo(
    () => project.caseStudy.featureGroups ?? [],
    [project.caseStudy.featureGroups]
  );

  // "overview" = default Showreel view; otherwise matches a featureGroup.id
  const [activeTabId, setActiveTabId] = useState<string>("overview");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [reelIndex, setReelIndex] = useState(0);
  const [reelPaused, setReelPaused] = useState(false);

  // Fullscreen Inspector state
  const [inspectorState, setInspectorState] = useState<{
    open: boolean;
    slides: readonly InspectorSlide[];
    initialIndex: number;
    key: number;
  }>({ open: false, slides: [], initialIndex: 0, key: 0 });

  const walkthroughSrc = getOptimizedVideoUrl(project.walkthroughUrl);
  const posterUrl = getVideoPosterUrl(
    project.walkthroughUrl,
    project.posterImage
  );

  // Top 3 curated screens powering the auto-cycling Ken Burns Showreel until Cloudinary video lands
  const reelSlides = useMemo<readonly InspectorSlide[]>(() => {
    const gallery = project.caseStudy.gallerySlides ?? [];
    if (gallery.length > 0) {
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

  // Auto-cycle Ken Burns showreel frames when on "overview" without an mp4 video
  useEffect(() => {
    if (
      activeTabId !== "overview" ||
      walkthroughSrc ||
      reelPaused ||
      prefersReducedMotion ||
      reelSlides.length <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % reelSlides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [
    activeTabId,
    prefersReducedMotion,
    reelPaused,
    reelSlides.length,
    walkthroughSrc,
  ]);

  const activeGroup = featureGroups.find((g) => g.id === activeTabId) ?? null;
  const backgroundDisplayWord = activeGroup
    ? activeGroup.displayWord
    : project.shortName;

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
    if (!activeGroup) return reelSlides;
    return activeGroup.slides.map((s) => ({
      id: s.id,
      image: s.image,
      title: s.title,
      tag: s.calloutTag,
      caption: s.calloutNote,
    }));
  }, [activeGroup, reelSlides]);

  const safeReelIndex =
    reelSlides.length > 0 ? reelIndex % reelSlides.length : 0;
  const activeReelSlide = reelSlides[safeReelIndex];

  return (
    <div className="bg-showcase-bg text-showcase-ink relative min-h-dvh w-full transition-colors duration-300 lg:grid lg:h-dvh lg:grid-cols-[310px_1fr] lg:overflow-hidden xl:grid-cols-[345px_1fr]">
      {/* ── LEFT EDITORIAL RAIL ──────────────────────────────────────────────── */}
      <aside className="border-showcase-border relative z-30 flex flex-col justify-between gap-6 border-b px-5 py-5 sm:px-8 lg:h-dvh lg:border-r lg:border-b-0 lg:px-7 lg:py-7">
        {/* Top Utility Strip + Editorial 2-Line Headline */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="text-showcase-ink-muted hover:text-showcase-ink focus-visible:outline-ring inline-flex items-center gap-1 text-xs font-medium transition-colors focus-visible:outline-2"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </Link>
              <span className="text-showcase-ink-muted text-xs">/</span>
              <Link
                href="/editorial"
                className="text-showcase-ink-muted hover:text-showcase-ink focus-visible:outline-ring text-xs font-medium transition-colors focus-visible:outline-2"
              >
                Editorial
              </Link>
            </div>

            <div className="flex items-center gap-1.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.shortName} live site`}
                  className="border-showcase-border bg-showcase-surface text-showcase-ink-secondary hover:border-showcase-accent hover:text-showcase-ink flex size-7 items-center justify-center rounded-full border transition-colors"
                >
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.shortName} on GitHub`}
                  className="border-showcase-border bg-showcase-surface text-showcase-ink-secondary hover:border-showcase-accent hover:text-showcase-ink flex size-7 items-center justify-center rounded-full border transition-colors"
                >
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              ) : null}
              <ThemeToggle />
            </div>
          </div>

          {/* 2-Line Editorial Headline (Reference Style) */}
          <header className="space-y-1.5">
            <p className="text-showcase-ink-muted font-mono text-[10.5px] tracking-widest uppercase">
              {project.year} · {project.role}
            </p>
            <h1 className="text-showcase-ink text-[26px] leading-[1.12] font-semibold tracking-[-0.03em] sm:text-[30px]">
              <span className="block">{project.shortName}</span>
              <span className="block">
                {project.caseStudy.headlineLead ?? "Interactive"}{" "}
                <em className="font-display text-showcase-accent text-[1.18em] font-normal italic">
                  {project.caseStudy.headlineItalic ?? "showcase"}
                </em>
              </span>
            </h1>
          </header>
        </div>

        {/* Middle Floating Sub-Headings Navigation (Desktop Vertical · Mobile Horizontal Pills) */}
        <nav
          aria-label="Project feature sections"
          className="flex [scrollbar-width:none] flex-row gap-2 overflow-x-auto pb-1 lg:my-auto lg:flex-col lg:gap-4 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {/* Default Tab: 00 Overview & Showreel */}
          <button
            type="button"
            onClick={() => {
              setActiveTabId("overview");
              setHoveredCardId(null);
            }}
            aria-current={activeTabId === "overview" ? "page" : undefined}
            className={cn(
              "group focus-visible:outline-ring shrink-0 rounded-full border px-3.5 py-2 text-left transition-all focus-visible:outline-2 lg:rounded-none lg:border-0 lg:px-0 lg:py-0.5",
              activeTabId === "overview"
                ? "border-showcase-accent bg-showcase-accent-soft lg:bg-transparent"
                : "border-showcase-border bg-showcase-surface/60 lg:bg-transparent"
            )}
          >
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 rounded-full transition-all",
                  activeTabId === "overview"
                    ? "bg-showcase-accent scale-100 opacity-100"
                    : "bg-showcase-ink-muted scale-75 opacity-0 group-hover:opacity-60"
                )}
              />
              <span
                className={cn(
                  "text-sm font-medium tracking-[-0.01em] transition-colors lg:text-[15px]",
                  activeTabId === "overview"
                    ? "text-showcase-accent font-semibold"
                    : "text-showcase-ink-secondary group-hover:text-showcase-ink"
                )}
              >
                Overview &amp; Showreel
              </span>
            </span>
            <span className="text-showcase-ink-muted mt-0.5 hidden pl-3.5 text-[11.5px] leading-snug lg:block">
              Product reel &amp; executive snapshot
            </span>
          </button>

          {/* Feature Sub-Headings */}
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
                className={cn(
                  "group focus-visible:outline-ring shrink-0 rounded-full border px-3.5 py-2 text-left transition-all focus-visible:outline-2 lg:rounded-none lg:border-0 lg:px-0 lg:py-0.5",
                  isActive
                    ? "border-showcase-accent bg-showcase-accent-soft lg:bg-transparent"
                    : "border-showcase-border bg-showcase-surface/60 lg:bg-transparent"
                )}
              >
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full transition-all",
                      isActive
                        ? "bg-showcase-accent scale-100 opacity-100"
                        : "bg-showcase-ink-muted scale-75 opacity-0 group-hover:opacity-60"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm font-medium tracking-[-0.01em] transition-colors lg:text-[15px]",
                      isActive
                        ? "text-showcase-accent font-semibold"
                        : "text-showcase-ink-secondary group-hover:text-showcase-ink"
                    )}
                  >
                    {group.label}
                  </span>
                </span>
                <span className="text-showcase-ink-muted mt-0.5 hidden pl-3.5 text-[11.5px] leading-snug lg:block">
                  {group.subtitle}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom-Left Case Study CTA & Next Project (Desktop) */}
        <div className="border-showcase-border hidden space-y-3 border-t pt-5 lg:block">
          <Link
            href={`/projects/${project.slug}/case-study`}
            className="group border-showcase-border bg-showcase-surface hover:border-showcase-accent focus-visible:outline-ring flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all focus-visible:outline-2"
          >
            <div className="min-w-0">
              <span className="text-showcase-accent flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider uppercase">
                <BookOpen className="size-3" aria-hidden="true" />
                <span>Technical Case Study</span>
              </span>
              <span className="text-showcase-ink mt-0.5 block text-sm font-semibold">
                Read Full Case Study
              </span>
            </div>
            <ArrowRight
              className="text-showcase-accent size-4 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="text-showcase-ink-muted hover:text-showcase-ink flex items-center justify-between px-1 text-xs transition-colors"
            >
              <span>Next project</span>
              <span className="inline-flex items-center gap-1 font-medium">
                {nextProject.shortName}
                <ArrowRight className="size-3" aria-hidden="true" />
              </span>
            </Link>
          ) : null}
        </div>
      </aside>

      {/* ── RIGHT INTERACTIVE EDITORIAL STAGE ────────────────────────────────── */}
      <main className="relative flex min-h-[62dvh] flex-1 flex-col justify-center overflow-hidden px-5 pt-6 pb-24 sm:px-8 lg:h-dvh lg:min-h-0 lg:p-0">
        {/* Giant Background Italic Instrument Serif Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={backgroundDisplayWord}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }
              }
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-showcase-watermark px-4 text-center text-[clamp(5.2rem,15.5vw,16.5rem)] leading-[0.86] font-normal tracking-[-0.03em] whitespace-nowrap italic"
            >
              {backgroundDisplayWord}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* STAGE STATE A: Default Overview & Showreel (Matches Sketch 2) */}
        <AnimatePresence mode="wait">
          {activeTabId === "overview" ? (
            <motion.section
              key="stage-overview"
              aria-label={`${project.shortName} overview showreel`}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col gap-4 lg:px-10"
            >
              {/* Framed 16:9 Cinema Showreel */}
              <div className="showcase-card-frame border-showcase-border bg-showcase-surface relative aspect-video w-full overflow-hidden rounded-2xl border">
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
                          prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                        }
                        animate={{ opacity: 1 }}
                        exit={
                          prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }
                        }
                        transition={{ duration: 0.5 }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={activeReelSlide.image}
                          alt={activeReelSlide.title}
                          fill
                          priority
                          sizes="(max-width: 1024px) 94vw, 820px"
                          className={cn(
                            "object-cover object-top",
                            !reelPaused && "animate-showcase-ken-burns"
                          )}
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Bottom Cinema Controls Overlay */}
                    <div className="from-showcase-bg/90 via-showcase-bg/25 absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t to-transparent p-4 sm:p-5">
                      <div className="min-w-0">
                        <span className="border-showcase-border bg-showcase-surface/90 text-showcase-accent inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md">
                          <span>Showreel Preview</span>
                          <span>·</span>
                          <span>{activeReelSlide.tag}</span>
                        </span>
                        <p className="text-showcase-ink mt-1.5 truncate text-sm font-semibold sm:text-base">
                          {activeReelSlide.title}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setReelPaused((p) => !p)}
                          aria-label={reelPaused ? "Resume reel" : "Pause reel"}
                          className="border-showcase-border bg-showcase-surface/90 text-showcase-ink hover:border-showcase-accent flex size-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors"
                        >
                          {reelPaused ? (
                            <Play className="size-3.5" aria-hidden="true" />
                          ) : (
                            <Pause className="size-3.5" aria-hidden="true" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            openInspector(reelSlides, safeReelIndex)
                          }
                          aria-label="Inspect current screen fullscreen"
                          className="border-showcase-border bg-showcase-surface/90 text-showcase-ink hover:border-showcase-accent inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-colors"
                        >
                          <Expand className="size-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">Fullscreen</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Minimal Showreel Footer Strip: Progress Pills + Explore Features Shortcut */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="flex items-center gap-2">
                  {reelSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setReelIndex(idx)}
                      aria-label={`Jump showreel to ${slide.title}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all",
                        idx === safeReelIndex
                          ? "bg-showcase-accent w-8"
                          : "bg-showcase-border hover:bg-showcase-ink-muted w-2.5"
                      )}
                    />
                  ))}
                  <span className="text-showcase-ink-muted ml-2 hidden text-xs sm:inline">
                    {project.tagline}
                  </span>
                </div>

                {featureGroups[0] ? (
                  <button
                    type="button"
                    onClick={() => setActiveTabId(featureGroups[0]!.id)}
                    className="text-showcase-accent hover:text-showcase-ink inline-flex items-center gap-1.5 font-mono text-xs font-semibold transition-colors"
                  >
                    <span>Explore {featureGroups[0].label}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </motion.section>
          ) : activeGroup ? (
            /* STAGE STATE B: Scattered Floating Feature Screens + Hover Hairline Callout Bar */
            <motion.section
              key={`stage-${activeGroup.id}`}
              aria-label={`${activeGroup.label} interface screens`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 h-full w-full"
            >
              {/* Desktop Scattered Constellation (Matches Sketch 1 + Reference Images 4 & 5) */}
              <div className="relative hidden h-full w-full lg:block">
                {activeGroup.slides.map((slide, idx) => {
                  const slot = resolveDesktopSlot(
                    idx,
                    activeGroup.slides.length,
                    slide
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
                        opacity: isDimmed ? 0.36 : 1,
                        y: 0,
                        scale: isHovered ? 1.035 : 1,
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
                        className="group showcase-card-frame border-showcase-border bg-showcase-surface hover:border-showcase-accent focus-visible:outline-ring relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border text-left transition-colors focus-visible:outline-2"
                      >
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          fill
                          sizes="42vw"
                          className="object-cover object-top"
                        />

                        {/* Subtle click-to-expand indicator on hover */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "border-showcase-border bg-showcase-surface/90 text-showcase-ink absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium backdrop-blur-md transition-opacity duration-200",
                            isHovered ? "opacity-100" : "opacity-0"
                          )}
                        >
                          <Expand className="size-3" />
                          <span>Zoom</span>
                        </span>
                      </button>

                      {/* Architectural Hover Linear Callout Bar (Dot -> Hairline -> Message) */}
                      <div
                        aria-hidden={!isHovered}
                        className={cn(
                          "pointer-events-none absolute top-1/2 z-50 flex -translate-y-1/2 items-center transition-opacity duration-200",
                          slot.calloutSide === "right"
                            ? "left-full flex-row"
                            : "right-full flex-row-reverse",
                          isHovered ? "opacity-100" : "opacity-0"
                        )}
                      >
                        {/* Anchor Dot on Card Edge */}
                        <span
                          className={cn(
                            "bg-showcase-accent ring-showcase-bg size-2 shrink-0 rounded-full ring-2 transition-transform duration-200",
                            slot.calloutSide === "right" ? "-ml-1" : "-mr-1",
                            isHovered ? "scale-100" : "scale-0"
                          )}
                        />

                        {/* Animated Linear Hairline Connector */}
                        <span
                          className={cn(
                            "bg-showcase-accent h-px w-8 shrink-0 transition-transform duration-300 ease-out xl:w-12",
                            slot.calloutSide === "right"
                              ? "origin-left"
                              : "origin-right",
                            isHovered ? "scale-x-100" : "scale-x-0"
                          )}
                        />

                        {/* Connected Floating Message Box */}
                        <div
                          className={cn(
                            "border-showcase-border bg-showcase-surface/95 showcase-card-frame w-56 rounded-xl border px-3.5 py-2.5 backdrop-blur-xl transition-all duration-300 xl:w-64",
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

                {/* Quiet Bottom-Right Stage Hint */}
                <div className="pointer-events-none absolute right-6 bottom-5 z-10 flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-showcase-ink-muted">
                    Hover any frame for architecture notes · Click to inspect
                    fullscreen
                  </span>
                </div>
              </div>

              {/* Mobile / Tablet Compact Staggered Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
                {activeGroup.slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() =>
                      openInspector(activeGroupInspectorSlides, idx)
                    }
                    className={cn(
                      "showcase-card-frame border-showcase-border bg-showcase-surface/95 overflow-hidden rounded-2xl border text-left transition-transform active:scale-[0.99]",
                      idx % 2 === 1 && "sm:mt-6"
                    )}
                  >
                    <div className="border-showcase-border relative aspect-[16/10] w-full border-b">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        sizes="(max-width: 640px) 92vw, 46vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-showcase-accent font-mono text-[10px] font-semibold tracking-wider uppercase">
                          {slide.calloutTag}
                        </span>
                        <Expand
                          className="text-showcase-ink-muted size-3.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-showcase-ink mt-1 text-sm font-semibold">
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
      </main>

      {/* Mobile Sticky Bottom Bar -> Read Full Case Study */}
      <div className="border-showcase-border bg-showcase-bg/92 fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="min-w-0">
          <p className="text-showcase-ink-muted font-mono text-[10px] uppercase">
            Deep Dive
          </p>
          <p className="text-showcase-ink truncate text-xs font-semibold">
            Architecture, Tables &amp; Flowchart
          </p>
        </div>

        <Link
          href={`/projects/${project.slug}/case-study`}
          className="bg-showcase-accent text-editorial-accent-foreground inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
        >
          <span>Case Study</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Fullscreen Image Inspector Modal */}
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
