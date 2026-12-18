"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Cpu,
  Expand,
  ExternalLink,
  Layers,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { CaseStudyLightboxModal } from "@/features/safari/components/case-study-lightbox-modal";
import { CaseStudyStickySplit } from "@/features/safari/components/case-study-sticky-split";
import { ProjectCarousel3D } from "@/features/safari/components/project-carousel-3d";
import { ProjectMetricsBar } from "@/features/safari/components/project-metrics-bar";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import { cn } from "@/lib/utils";
import type {
  ArchitectureNode,
  CaseStudyGallerySlide,
  PortfolioProject,
} from "@/types";

export interface CaseStudyReaderProps {
  project: PortfolioProject;
  mode: "window" | "page";
}

function nodeCoordinates(node: ArchitectureNode): { x: number; y: number } {
  const xMap: Record<0 | 1 | 2, number> = { 0: 36, 1: 270, 2: 504 };
  const yMap: Record<0 | 1, number> = { 0: 32, 1: 140 };
  return { x: xMap[node.column], y: yMap[node.row] };
}

/**
 * Dual-route 3-Act Case Study reader shared cleanly between the macOS
 * `casestudy` window and standalone `/projects/[slug]` route:
 * - Act 1: Minimalist masthead, Google XYZ metrics, Ecosystem surface tabs &
 *          pure CSS 3D orbital carousel (+ sticky PiP video when available).
 * - Act 2: DB10-style sticky UX narrative split, SVG system architecture
 *          line-draw, engineering trade-offs, and verified outcomes.
 * - Act 3: On-demand DB10 full-screen horizontal exhibition modal.
 */
export function CaseStudyReader({ project, mode }: CaseStudyReaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoStageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isStageVisible, setIsStageVisible] = useState(true);
  const [pipDismissed, setPipDismissed] = useState(false);
  const [activeSurfaceId, setActiveSurfaceId] = useState<string>("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const walkthroughSrc = getOptimizedVideoUrl(project.walkthroughUrl);
  const posterUrl = getVideoPosterUrl(
    project.walkthroughUrl,
    project.posterImage
  );

  // Build unified gallery slide deck (supports both rich gallerySlides & legacy showcaseCards)
  const allSlides = useMemo<readonly CaseStudyGallerySlide[]>(() => {
    if (
      project.caseStudy.gallerySlides &&
      project.caseStudy.gallerySlides.length > 0
    ) {
      return project.caseStudy.gallerySlides;
    }
    return project.caseStudy.showcaseCards.map((card, index) => ({
      id: `${project.slug}-card-${index}`,
      image: card.image,
      title: card.title,
      caption: card.caption,
      tag: `Screen ${String(index + 1).padStart(2, "0")}`,
    }));
  }, [
    project.caseStudy.gallerySlides,
    project.caseStudy.showcaseCards,
    project.slug,
  ]);

  const surfaces = project.caseStudy.surfaces ?? [];

  const filteredSlides = useMemo(() => {
    if (activeSurfaceId === "all" || surfaces.length === 0) return allSlides;
    const matches = allSlides.filter((s) => s.surfaceId === activeSurfaceId);
    return matches.length > 0 ? matches : allSlides;
  }, [activeSurfaceId, allSlides, surfaces.length]);

  const activeSurfaceMeta = surfaces.find((s) => s.id === activeSurfaceId);

  const openLightboxAtSlide = (slide: CaseStudyGallerySlide) => {
    const idx = allSlides.findIndex((s) => s.id === slide.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  const openLightboxByImage = (image: string) => {
    const idx = allSlides.findIndex((s) => s.image === image);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  // Scoped Lenis + GSAP ScrollTrigger choreography (zero initial / bundle cost)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let lenisInstance: import("lenis").default | null = null;
    let gsapContext: { revert: () => void } | null = null;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);

      if (cancelled || !contentRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      const scrollerEl = mode === "window" ? scrollRef.current : null;
      if (mode === "window" && (!scrollerEl || !contentRef.current)) return;

      const lenis =
        mode === "window" && scrollerEl && contentRef.current
          ? new Lenis({
              wrapper: scrollerEl,
              content: contentRef.current,
              smoothWheel: true,
              lerp: 0.1,
            })
          : new Lenis({
              smoothWheel: true,
              lerp: 0.1,
            });

      lenisInstance = lenis;
      lenis.on("scroll", () => {
        ScrollTrigger.update();
      });

      const onFrame = (time: number) => {
        if (cancelled) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(onFrame);
      };
      rafId = window.requestAnimationFrame(onFrame);

      gsapContext = gsap.context(() => {
        const scroller =
          mode === "window" ? (scrollerEl ?? undefined) : undefined;

        gsap.from("[data-cs-metric]", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-cs-metrics-grid]",
            scroller,
            start: "top 88%",
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-cs-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              scroller,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<SVGPathElement>("[data-cs-edge]").forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-cs-architecture]",
              scroller,
              start: "top 82%",
              once: true,
            },
          });
        });
      }, contentRef);
    })();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
      gsapContext?.revert();
    };
  }, [mode, project.slug]);

  // IntersectionObserver for automatic sticky Picture-in-Picture docking
  useEffect(() => {
    const stageEl = videoStageRef.current;
    if (!stageEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsStageVisible(entry.isIntersecting);
      },
      {
        root: mode === "window" ? scrollRef.current : null,
        threshold: 0.25,
      }
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, [mode, walkthroughSrc]);

  const togglePlayback = () => {
    setPipDismissed(false);
    if (walkthroughSrc && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const scrollBackToStage = () => {
    if (mode === "window") {
      scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const showPip = isPlaying && !isStageVisible && !pipDismissed;
  const nodeMap = new Map(
    project.caseStudy.architectureNodes.map((n) => [n.id, n])
  );
  const storyChapters = project.caseStudy.storyChapters ?? [];
  const tradeOffs = project.caseStudy.tradeOffs ?? [];

  const innerArticle = (
    <div ref={contentRef} className="space-y-12 pb-14">
      {/* ── ACT 1 · Editorial Masthead ──────────────────────────────────────── */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border-divider bg-surface-muted text-os-accent rounded-full border px-3 py-1 font-mono text-[11px] font-medium">
              {project.year} · Case Study
            </span>
            <span className="text-text-secondary text-xs font-medium">
              {project.role}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ProjectMetricsBar slug={project.slug} />

            {mode === "window" ? (
              <Link
                href={`/projects/${project.slug}`}
                className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2"
              >
                <Maximize2 className="size-3" aria-hidden="true" />
                <span>Full Page Route</span>
              </Link>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2"
              >
                <span>Live Site</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2"
              >
                <span>GitHub</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-text-primary text-3xl font-bold tracking-[-0.03em] text-balance sm:text-5xl">
            {project.name}
          </h1>

          <p className="text-text-secondary max-w-3xl text-sm leading-relaxed sm:text-base">
            {project.caseStudy.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border-divider bg-surface-muted text-text-secondary rounded-md border px-2.5 py-0.5 font-mono text-[11.5px] font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Google XYZ Impact Telemetry Bar */}
      <section
        data-cs-metrics-grid
        aria-label="Key project outcomes"
        className="grid gap-3 sm:grid-cols-3"
      >
        {project.caseStudy.metrics.map((metric) => (
          <div
            key={metric.label}
            data-cs-metric
            className="border-divider bg-surface-muted/75 rounded-2xl border p-4 sm:p-5"
          >
            <p className="text-text-muted font-mono text-[11px] font-medium tracking-wider uppercase">
              {metric.label}
            </p>
            <p className="text-os-accent mt-1.5 font-mono text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
              {metric.value}
            </p>
          </div>
        ))}
      </section>

      {/* Ecosystem Surface Tabs (for Multi-App Builds & Conversion Lab) */}
      {surfaces.length > 0 ? (
        <div className="space-y-3">
          <div
            role="tablist"
            aria-label="Project surfaces"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeSurfaceId === "all"}
              onClick={() => setActiveSurfaceId("all")}
              className={cn(
                "focus-visible:outline-ring rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2",
                activeSurfaceId === "all"
                  ? "border-os-accent bg-os-accent text-os-accent-foreground"
                  : "border-divider bg-surface text-text-secondary hover:text-text-primary"
              )}
            >
              All Surfaces ({allSlides.length})
            </button>
            {surfaces.map((surface) => {
              const count = allSlides.filter(
                (s) => s.surfaceId === surface.id
              ).length;
              return (
                <button
                  key={surface.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSurfaceId === surface.id}
                  onClick={() => setActiveSurfaceId(surface.id)}
                  className={cn(
                    "focus-visible:outline-ring rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2",
                    activeSurfaceId === surface.id
                      ? "border-os-accent bg-os-accent text-os-accent-foreground"
                      : "border-divider bg-surface text-text-secondary hover:text-text-primary"
                  )}
                >
                  {surface.label}
                  {count > 0 ? ` (${count})` : ""}
                </button>
              );
            })}
          </div>

          {activeSurfaceMeta ? (
            <p className="border-divider bg-surface-muted/60 text-text-secondary rounded-xl border px-4 py-2.5 text-xs leading-relaxed">
              <strong className="text-text-primary font-semibold">
                {activeSurfaceMeta.label}:
              </strong>{" "}
              {activeSurfaceMeta.summary}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Walkthrough Video Stage (Auto-renders whenever Cloudinary walkthrough video is attached) */}
      {walkthroughSrc ? (
        <div
          ref={videoStageRef}
          className="border-divider bg-surface shadow-window relative aspect-video w-full overflow-hidden rounded-2xl border"
        >
          <video
            ref={videoRef}
            src={walkthroughSrc}
            poster={posterUrl}
            playsInline
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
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
        </div>
      ) : null}

      {/* Interactive CSS 3D Orbital Carousel Strip */}
      <ProjectCarousel3D
        key={`${project.slug}-${activeSurfaceId}`}
        slides={filteredSlides}
        onInspectSlide={openLightboxAtSlide}
        compact={mode === "window"}
      />

      {/* ── ACT 2 · Scannable Editorial Body ────────────────────────────────── */}

      {/* 01 · Product & UX Story (DB10 Sticky Split) */}
      {storyChapters.length > 0 ? (
        <CaseStudyStickySplit
          chapters={storyChapters}
          onInspectImage={(image) => openLightboxByImage(image)}
          mode={mode}
        />
      ) : null}

      {/* Problem & Solution Executive Breakdown */}
      <section data-cs-reveal className="grid gap-4 sm:grid-cols-2">
        <div className="border-divider bg-surface-muted/65 space-y-2 rounded-2xl border p-5 sm:p-6">
          <p className="text-os-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
            Friction &amp; Constraints
          </p>
          <h2 className="text-text-primary text-base font-semibold">
            The Engineering Challenge
          </h2>
          <p className="text-text-secondary text-sm leading-relaxed">
            {project.caseStudy.problem}
          </p>
        </div>

        <div className="border-divider bg-surface-muted/65 space-y-2 rounded-2xl border p-5 sm:p-6">
          <p className="text-os-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
            Architectural Approach
          </p>
          <h2 className="text-text-primary text-base font-semibold">
            System Solution
          </h2>
          <p className="text-text-secondary text-sm leading-relaxed">
            {project.caseStudy.solution}
          </p>
        </div>
      </section>

      {/* 02 · System Design & Architecture Blueprint */}
      <section
        data-cs-reveal
        data-cs-architecture
        className="border-divider bg-surface-muted/55 space-y-5 rounded-3xl border p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-os-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
              02 · System Design &amp; Data Flow
            </p>
            <div className="mt-1 flex items-center gap-2">
              <Layers className="text-os-accent size-4" aria-hidden="true" />
              <h2 className="text-text-primary text-lg font-bold tracking-tight">
                Architecture Blueprint
              </h2>
            </div>
          </div>
          <span className="border-divider bg-surface text-text-muted rounded-full border px-2.5 py-1 font-mono text-[11px]">
            3-Tier Interactive SVG Flow
          </span>
        </div>

        <div className="border-divider bg-canvas/70 w-full overflow-x-auto rounded-2xl border p-3 sm:p-4">
          <svg
            viewBox="0 0 720 228"
            className="h-auto w-full min-w-[560px]"
            role="img"
            aria-label={`${project.shortName} system architecture flow`}
          >
            {project.caseStudy.architectureEdges.map((edge) => {
              const fromNode = nodeMap.get(edge.from);
              const toNode = nodeMap.get(edge.to);
              if (!fromNode || !toNode) return null;
              const start = nodeCoordinates(fromNode);
              const end = nodeCoordinates(toNode);
              const x1 = start.x + 176;
              const y1 = start.y + 32;
              const x2 = end.x;
              const y2 = end.y + 32;
              const midX = (x1 + x2) / 2;
              const d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;

              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path
                    data-cs-edge
                    d={d}
                    fill="none"
                    stroke="var(--os-accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {edge.label ? (
                    <text
                      x={midX}
                      y={(y1 + y2) / 2 - 6}
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                    >
                      {edge.label}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {project.caseStudy.architectureNodes.map((node) => {
              const { x, y } = nodeCoordinates(node);
              return (
                <g key={node.id} transform={`translate(${x}, ${y})`}>
                  <rect
                    width="176"
                    height="64"
                    rx="12"
                    fill="var(--surface-elevated)"
                    stroke="var(--glass-border)"
                    strokeWidth="1"
                  />
                  <text
                    x="14"
                    y="26"
                    fill="var(--text-primary)"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="var(--font-sans)"
                  >
                    {node.label}
                  </text>
                  <text
                    x="14"
                    y="45"
                    fill="var(--text-secondary)"
                    fontSize="10.5"
                    fontFamily="var(--font-mono)"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* 3 Engineering Trade-Off Cards */}
        {tradeOffs.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-3">
            {tradeOffs.map((item) => (
              <div
                key={item.title}
                className="border-divider bg-surface/80 space-y-2 rounded-2xl border p-4"
              >
                <div className="flex items-center gap-2">
                  <Cpu
                    className="text-os-accent size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-text-primary text-xs font-semibold">
                    {item.title}
                  </h3>
                </div>
                <p className="text-text-secondary text-xs leading-relaxed">
                  {item.decision}
                </p>
                <p className="border-divider text-text-primary border-t pt-2 font-mono text-[11px] leading-snug">
                  → {item.impact}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      {/* 03 · Code-Verified Outcomes (Google XYZ) */}
      <section data-cs-reveal className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-os-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
              03 · Verified Engineering Impact
            </p>
            <h2 className="text-text-primary mt-1 text-lg font-bold tracking-tight sm:text-xl">
              Key Deliverables &amp; Outcomes
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setLightboxIndex(0);
              setLightboxOpen(true);
            }}
            className="border-glass-highlight bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2"
          >
            <Expand className="text-os-accent size-3.5" aria-hidden="true" />
            <span>Open Horizontal Screen Exhibition</span>
          </button>
        </div>

        <ul className="grid gap-3 sm:grid-cols-3">
          {project.caseStudy.highlights.map((highlight) => (
            <li
              key={highlight}
              className="border-divider bg-surface-muted/65 text-text-primary flex items-start gap-2.5 rounded-2xl border p-4 text-xs leading-relaxed sm:text-[13px]"
            >
              <Check
                className="text-terminal-green mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Optional Interactive Poster Preview Strip if no Cloudinary video yet */}
      {!walkthroughSrc ? (
        <div
          ref={videoStageRef}
          className="border-divider bg-surface-muted/45 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <div className="border-divider relative h-10 w-16 shrink-0 overflow-hidden rounded-lg border">
              <Image
                src={posterUrl}
                alt={project.shortName}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-text-primary text-xs font-semibold">
                Walkthrough Video Reel — Ready for Cloudinary Drop
              </p>
              <p className="text-text-muted text-[11px]">
                Inspect all {allSlides.length} crisp 16:10 captures now in the
                horizontal exhibition theater.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={togglePlayback}
            className="border-divider bg-surface text-text-primary hover:bg-surface-elevated inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="text-os-accent size-3" aria-hidden="true" />
                <span>Hide PiP Preview</span>
              </>
            ) : (
              <>
                <Play className="text-os-accent size-3" aria-hidden="true" />
                <span>Test Sticky PiP</span>
              </>
            )}
          </button>
        </div>
      ) : null}
    </div>
  );

  return (
    <>
      {mode === "window" ? (
        <div
          ref={scrollRef}
          className="relative h-full overflow-y-auto px-6 py-6 sm:px-8"
        >
          {innerArticle}
        </div>
      ) : (
        <div className="relative">{innerArticle}</div>
      )}

      {/* ── ACT 3 · Full-Screen DB10 Horizontal Exhibition Modal ───────────── */}
      <CaseStudyLightboxModal
        isOpen={lightboxOpen}
        projectTitle={project.name}
        slides={allSlides}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />

      {/* Draggable Sticky macOS Picture-in-Picture Mini-Player */}
      {showPip ? (
        <motion.aside
          drag={!prefersReducedMotion}
          dragMomentum={false}
          aria-label="Pinned walkthrough preview"
          className="border-glass-highlight bg-window/90 text-text-primary shadow-window-focused fixed right-5 bottom-5 z-[900] w-72 cursor-grab overflow-hidden rounded-2xl border backdrop-blur-2xl active:cursor-grabbing"
        >
          <div className="border-divider relative aspect-video w-full border-b">
            <Image
              src={posterUrl}
              alt={project.shortName}
              fill
              sizes="288px"
              className="object-cover"
            />
            <div className="from-canvas/85 absolute inset-0 bg-gradient-to-t to-transparent" />
            <div className="absolute inset-x-2.5 bottom-2 flex items-center justify-between gap-2">
              <span className="truncate text-[11px] font-semibold">
                {project.shortName} · PiP
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label="Pause walkthrough"
                  className="bg-os-accent text-os-accent-foreground flex size-6 items-center justify-center rounded-full"
                >
                  <Pause className="size-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={scrollBackToStage}
                  aria-label="Scroll back to top"
                  className="border-glass-border bg-window/85 text-text-primary flex size-6 items-center justify-center rounded-full border"
                >
                  <ArrowUp className="size-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setPipDismissed(true)}
                  aria-label="Dismiss mini player"
                  className="border-glass-border bg-window/85 text-text-primary flex size-6 items-center justify-center rounded-full border"
                >
                  <X className="size-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      ) : null}
    </>
  );
}
