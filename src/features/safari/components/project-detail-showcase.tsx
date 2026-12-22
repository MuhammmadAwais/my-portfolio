"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
  nextProject: PortfolioProject | null;
}

interface SlotPosition {
  wrapperClass: string;
  calloutSide: "left" | "right";
}

/**
 * Splits a title into two staggered monumental editorial lines (matching the
 * "Our / Team" typographic composition) so giant italic letterforms weave
 * visibly above, between, and behind the scattered gallery prints.
 */
function splitTwoLines(phrase: string): [string, string] {
  const parts = phrase.trim().split(/\s+/);
  if (parts.length >= 2) {
    return [parts[0]!, parts.slice(1).join(" ")];
  }
  const word = parts[0] ?? "";
  if (word.length <= 5) return [word, ""];
  const mid = Math.ceil(word.length / 2);
  return [word.slice(0, mid), word.slice(mid)];
}

/**
 * Curated compact editorial coordinates modeled directly on the reference
 * gallery: crisp, smaller prints (24–28% width) spaced across the 2-line giant
 * italic serif so letterforms stay open and legible around every frame.
 */
function resolveDesktopSlot(index: number, total: number): SlotPosition {
  if (total === 2) {
    const twoSlots: readonly SlotPosition[] = [
      { wrapperClass: "top-[14%] left-[12%] w-[31%]", calloutSide: "right" },
      { wrapperClass: "bottom-[13%] right-[7%] w-[31%]", calloutSide: "left" },
    ];
    return twoSlots[index % 2]!;
  }

  if (total === 3) {
    const threeSlots: readonly SlotPosition[] = [
      { wrapperClass: "top-[12%] left-[10%] w-[27%]", calloutSide: "right" },
      { wrapperClass: "top-[8%] right-[6%] w-[26%]", calloutSide: "left" },
      { wrapperClass: "bottom-[12%] left-[38%] w-[27%]", calloutSide: "left" },
    ];
    return threeSlots[index % 3]!;
  }

  // 4-card asymmetric editorial constellation matching the "Our / Team" rhythm
  const fourSlots: readonly SlotPosition[] = [
    { wrapperClass: "top-[13%] left-[16%] w-[24%]", calloutSide: "right" },
    { wrapperClass: "top-[6%] right-[5%] w-[24%]", calloutSide: "left" },
    { wrapperClass: "bottom-[14%] left-[4%] w-[24%]", calloutSide: "right" },
    { wrapperClass: "top-[47%] left-[50%] w-[24%]", calloutSide: "right" },
  ];
  const fallback = fourSlots[index % 4]!;
  return {
    wrapperClass: fallback.wrapperClass,
    calloutSide: fallback.calloutSide,
  };
}

/**
 * Pure 100vh zero-scroll Minimal Editorial Project Detail Showcase (`/projects/[slug]`).
 * One unified open canvas (no vertical divider line, no SaaS boxes):
 * - Left Column: Minimal back link, crisp 2-line editorial headline with italic
 *   serif accent, large graceful serif sub-headings with underline active state,
 *   and quiet floating bottom-left Case Study link.
 * - Right Stage: Monumental 2-line staggered italic Instrument Serif background
 *   typography; opens on a clean 16:9 Showreel and shifts to compact scattered
 *   prints with animated hairline callout bars on hover and Fullscreen Inspector.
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

  const walkthroughSrc = getOptimizedVideoUrl(project.walkthroughUrl);
  const posterUrl = getVideoPosterUrl(
    project.walkthroughUrl,
    project.posterImage
  );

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
  const rawDisplayWord = activeGroup
    ? activeGroup.displayWord
    : project.shortName;
  const [bgLineOne, bgLineTwo] = splitTwoLines(rawDisplayWord);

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
    <div className="bg-showcase-bg text-showcase-ink relative min-h-dvh w-full transition-colors duration-300 lg:grid lg:h-dvh lg:grid-cols-[290px_1fr] lg:overflow-hidden xl:grid-cols-[330px_1fr]">
      {/* ── LEFT FLOATING EDITORIAL COLUMN (Zero Vertical Divider / Zero Boxes) ── */}
      <aside className="relative z-30 flex flex-col justify-between gap-7 px-6 py-6 sm:px-9 lg:h-dvh lg:py-9 lg:pr-2 lg:pl-11">
        {/* Minimal Top Nav + Crisp 2-Line Editorial Headline */}
        <div className="space-y-8">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/editorial"
              className="text-showcase-ink-muted hover:text-showcase-ink focus-visible:outline-ring inline-flex items-center gap-1.5 text-xs transition-colors focus-visible:outline-2"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back</span>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-showcase-ink-muted hover:text-showcase-ink text-xs transition-colors"
              >
                Desktop
              </Link>
              <ThemeToggle />
            </div>
          </div>

          {/* Reference-Faithful 2-Line Headline */}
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

        {/* Middle Floating Serif Sub-Headings (Underline Active · Zero Dots) */}
        <nav
          aria-label="Project feature sections"
          className="flex [scrollbar-width:none] flex-row gap-5 overflow-x-auto pb-1 lg:my-auto lg:flex-col lg:gap-5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {/* Default Tab: Overview */}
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
            <span className="text-showcase-ink-muted mt-1 hidden max-w-[230px] text-[11.5px] leading-snug lg:block">
              Product reel &amp; executive snapshot
            </span>
          </button>

          {/* Clickable Feature Sub-Headings */}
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
                <span className="text-showcase-ink-muted mt-1 hidden max-w-[235px] text-[11.5px] leading-snug lg:block">
                  {group.subtitle}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom-Left Floating Case Study Link (Pure Editorial · Zero Box) */}
        <div className="hidden space-y-4 lg:block">
          <Link
            href={`/projects/${project.slug}/case-study`}
            className="group focus-visible:outline-ring inline-block focus-visible:outline-2"
          >
            <span className="font-display text-showcase-ink group-hover:text-showcase-accent relative inline-flex items-center gap-1.5 pb-0.5 text-[23px] leading-tight transition-colors">
              <span>Case Study</span>
              <ArrowUpRight
                className="text-showcase-accent size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="bg-showcase-accent absolute right-0 bottom-0 left-0 h-px origin-left scale-x-40 transition-transform duration-300 group-hover:scale-x-100"
              />
            </span>
            <span className="text-showcase-ink-muted mt-0.5 block text-[11px]">
              Architecture, tables &amp; system flowchart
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
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="hover:text-showcase-ink ml-auto transition-colors"
              >
                Next: {nextProject.shortName} →
              </Link>
            ) : null}
          </div>
        </div>
      </aside>

      {/* ── RIGHT INTERACTIVE EDITORIAL STAGE ────────────────────────────────── */}
      <main className="relative flex min-h-[64dvh] flex-1 flex-col justify-center overflow-hidden px-5 pt-4 pb-24 sm:px-8 lg:h-dvh lg:min-h-0 lg:p-0">
        {/* Monumental 2-Line Staggered Italic Serif Typography ("Our / Team" Composition) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden px-4 select-none lg:px-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={rawDisplayWord}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }
              }
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-showcase-watermark flex flex-col leading-[0.76] font-normal tracking-[-0.03em] italic"
            >
              <span className="self-center pl-[14%] text-[clamp(6.8rem,19vw,21rem)] whitespace-nowrap">
                {bgLineOne}
              </span>
              {bgLineTwo ? (
                <span className="-mt-[0.06em] self-start pl-[2%] text-[clamp(7.4rem,21vw,23.5rem)] whitespace-nowrap">
                  {bgLineTwo}
                </span>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* STATE A: Default Minimal Cinema Showreel (Sketch 2) */}
        <AnimatePresence mode="wait">
          {activeTabId === "overview" ? (
            <motion.section
              key="stage-overview"
              aria-label={`${project.shortName} showreel`}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto flex w-full max-w-[780px] flex-col gap-3 lg:mr-[7%] lg:ml-auto lg:w-[76%]"
            >
              <div className="group showcase-card-frame border-showcase-border bg-showcase-surface relative aspect-video w-full overflow-hidden rounded-[6px] border">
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
                        transition={{ duration: 0.55 }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={activeReelSlide.image}
                          alt={activeReelSlide.title}
                          fill
                          priority
                          sizes="(max-width: 1024px) 94vw, 780px"
                          className={cn(
                            "object-cover object-top",
                            !reelPaused && "animate-showcase-ken-burns"
                          )}
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Minimal Hover-Only Cinema Controls (Zero Clutter) */}
                    <div className="absolute right-3 bottom-3 flex items-center gap-1.5 opacity-90 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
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
                        onClick={() => openInspector(reelSlides, safeReelIndex)}
                        aria-label="Inspect screen fullscreen"
                        className="border-showcase-border bg-showcase-surface/90 text-showcase-ink hover:border-showcase-accent flex size-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors"
                      >
                        <Expand className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Whisper-Quiet Progress Hairlines */}
              {!walkthroughSrc && activeReelSlide ? (
                <div className="flex items-center justify-between gap-4 px-0.5">
                  <span className="text-showcase-ink-muted truncate text-xs">
                    {activeReelSlide.title}
                  </span>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {reelSlides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setReelIndex(idx)}
                        aria-label={`View ${slide.title}`}
                        className={cn(
                          "h-[2px] transition-all",
                          idx === safeReelIndex
                            ? "bg-showcase-accent w-7"
                            : "bg-showcase-border hover:bg-showcase-ink-muted w-3"
                        )}
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </motion.section>
          ) : activeGroup ? (
            /* STATE B: Compact Scattered Gallery Prints Weaving Through Giant 2-Line Serif */
            <motion.section
              key={`stage-${activeGroup.id}`}
              aria-label={`${activeGroup.label} screens`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="relative z-10 h-full w-full"
            >
              {/* Desktop Editorial Constellation */}
              <div className="relative hidden h-full w-full lg:block">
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
                          : { opacity: 0, y: 16, scale: 0.96 }
                      }
                      animate={{
                        opacity: isDimmed ? 0.34 : 1,
                        y: 0,
                        scale: isHovered ? 1.045 : 1,
                      }}
                      transition={{
                        duration: 0.36,
                        delay: isDimmed || isHovered ? 0 : idx * 0.055,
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
                        className="showcase-card-frame border-showcase-border bg-showcase-surface hover:border-showcase-accent focus-visible:outline-ring relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[4px] border text-left transition-colors focus-visible:outline-2"
                      >
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          fill
                          sizes="30vw"
                          className="object-cover object-top"
                        />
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
                            "border-showcase-border bg-showcase-surface/95 showcase-card-frame w-52 rounded-[6px] border px-3 py-2.5 backdrop-blur-xl transition-all duration-300 xl:w-60",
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
                      "showcase-card-frame border-showcase-border bg-showcase-surface/95 overflow-hidden rounded-[6px] border text-left transition-transform active:scale-[0.99]",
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
                      <span className="text-showcase-accent font-mono text-[10px] font-semibold tracking-wider uppercase">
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
      </main>

      {/* Mobile Sticky Bottom Bar -> Case Study */}
      <div className="border-showcase-border bg-showcase-bg/92 fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t px-5 py-3 backdrop-blur-xl lg:hidden">
        <span className="text-showcase-ink-muted text-xs">
          Architecture, tables &amp; flowchart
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
