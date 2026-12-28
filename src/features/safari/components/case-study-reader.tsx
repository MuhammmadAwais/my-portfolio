"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ArchitectureSpecTable } from "@/features/safari/components/architecture-spec-table";
import { EditorialRichText } from "@/features/safari/components/editorial-rich-text";
import type { InspectorSlide } from "@/features/safari/components/fullscreen-image-inspector";
import { InteractiveGridBackdrop } from "@/features/safari/components/interactive-grid-backdrop";
import { ProjectMetricsBar } from "@/features/safari/components/project-metrics-bar";
import {
  ScrollTiltVideoStage,
  type ReelScene,
} from "@/features/safari/components/scroll-tilt-video-stage";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { ArchitectureNode, PortfolioProject } from "@/types";

const DynamicCaseStudyCarousel3D = dynamic(
  () =>
    import("@/features/safari/components/case-study-carousel-3d").then(
      (mod) => mod.CaseStudyCarousel3D
    ),
  { ssr: false }
);

const DynamicFullscreenImageInspector = dynamic(
  () =>
    import("@/features/safari/components/fullscreen-image-inspector").then(
      (mod) => mod.FullscreenImageInspector
    ),
  { ssr: false }
);

export interface CaseStudyReaderProps {
  project: PortfolioProject;
  otherProjects?: readonly PortfolioProject[];
  mode: "window" | "page";
}

function nodeCoordinates(node: ArchitectureNode): { x: number; y: number } {
  const xMap: Record<0 | 1 | 2, number> = { 0: 16, 1: 274, 2: 532 };
  const yMap: Record<0 | 1, number> = { 0: 24, 1: 146 };
  return { x: xMap[node.column], y: yMap[node.row] };
}

function ChapterMarginHeader({
  index,
  title,
  isPage,
}: {
  index: string;
  title: string;
  isPage: boolean;
}) {
  return (
    <div className={cn(isPage && "lg:col-span-3")}>
      <div className={cn(isPage && "lg:sticky lg:top-28")}>
        <span className="text-showcase-accent block font-mono text-[11px] font-medium tracking-[0.22em] uppercase tabular-nums">
          {index}
        </span>
        <h2 className="text-showcase-ink mt-2 text-2xl font-semibold tracking-[-0.025em] sm:text-[26px]">
          {title}
        </h2>
      </div>
    </div>
  );
}

/**
 * Swiss Asymmetric Negative-Whitespace Editorial Monograph
 * (`/projects/[slug]/case-study` & macOS Desktop `CaseStudyWindow`):
 * - Full-bleed Hero Band with fading dimmed+hover-glow boxes grid & 3D scroll-tilted video
 * - Unboxed Petrol Engineering Stats Ledger + Horizontal Swiss Overview Dossier strip
 *   (replacing the dense permanent sidebar so 25–30% of the viewport stays calm open void)
 * - Sequential 3/9 asymmetric chapters (`py-20 sm:py-28 lg:py-32`) paced by full-width
 *   visual breathers: standalone italic pull-quote interlude, shadowless wide breakout
 *   figures, full-width SVG flowchart & textured spec table, and 2/3-column hairline grids
 */
export function CaseStudyReader({
  project,
  otherProjects = [],
  mode,
}: CaseStudyReaderProps) {
  const [inspectorState, setInspectorState] = useState<{
    open: boolean;
    initialIndex: number;
    key: number;
  }>({ open: false, initialIndex: 0, key: 0 });

  useEffect(() => {
    trackEvent("case_study_viewed", {
      slug: project.slug,
      view: "deep_dive",
    });
  }, [project.slug]);

  const narrative = project.caseStudy.narrative;
  const walkthroughSrc = getOptimizedVideoUrl(project.walkthroughUrl);
  const heroPoster = getVideoPosterUrl(
    project.walkthroughUrl,
    project.posterImage
  );

  // Deduplicated showcase screens for the auto-playing hero reel when no MP4 is set yet
  const reelScenes = useMemo<readonly ReelScene[]>(() => {
    const seen = new Set<string>();
    const list: ReelScene[] = [];
    const pushScene = (id: string, image: string, title: string) => {
      if (!image || seen.has(image)) return;
      seen.add(image);
      list.push({ id, image, title });
    };

    pushScene(`${project.slug}-poster`, heroPoster, project.name);
    for (const slide of project.caseStudy.gallerySlides ?? []) {
      pushScene(slide.id, slide.image, slide.title);
      if (list.length >= 5) break;
    }
    return list;
  }, [heroPoster, project.caseStudy.gallerySlides, project.name, project.slug]);

  // Ordered zoomable figures matching the inline visual cadence
  const inspectorSlides = useMemo<readonly InspectorSlide[]>(() => {
    const slides: InspectorSlide[] = [
      {
        id: `${project.slug}-hero`,
        image: project.posterImage,
        title: project.name,
        tag: project.year,
        caption: project.tagline,
      },
    ];
    if (narrative?.approachFigure) {
      slides.push({
        id: `${project.slug}-approach-fig`,
        ...narrative.approachFigure,
      });
    }
    if (narrative?.decisionsFigure) {
      slides.push({
        id: `${project.slug}-decisions-fig`,
        ...narrative.decisionsFigure,
      });
    }
    return slides;
  }, [
    narrative,
    project.name,
    project.posterImage,
    project.slug,
    project.tagline,
    project.year,
  ]);

  const approachFigureIndex = narrative?.approachFigure ? 1 : 0;
  const decisionsFigureIndex = narrative?.decisionsFigure
    ? narrative?.approachFigure
      ? 2
      : 1
    : 0;

  const nodeMap = new Map(
    project.caseStudy.architectureNodes.map((n) => [n.id, n])
  );
  const specTable = project.caseStudy.specTable ?? [];
  const tradeOffs = project.caseStudy.tradeOffs ?? [];
  const isPage = mode === "page";

  const stats = narrative?.stats ?? project.caseStudy.metrics;
  const challengeParagraphs = narrative?.challenge ?? [
    project.caseStudy.problem,
  ];
  const goals = narrative?.goals ?? [];
  const approachParagraphs = narrative?.approach ?? [
    project.caseStudy.solution,
  ];
  const resultBullets = narrative?.results ?? project.caseStudy.highlights;
  const keyTakeaway = project.caseStudy.highlights[0] ?? null;

  const openInspectorAt = (index: number) => {
    setInspectorState((prev) => ({
      open: true,
      initialIndex: Math.max(0, Math.min(inspectorSlides.length - 1, index)),
      key: prev.key + 1,
    }));
  };

  const chapterSpacing = isPage ? "py-20 sm:py-28 lg:py-32" : "py-10";
  const chapterGrid = isPage
    ? "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
    : "grid grid-cols-1 gap-6";

  const articleContent = (
    <div className={cn(isPage ? "pb-8" : "space-y-2 pb-10")}>
      {/* ── ACT 0: FULL-BLEED HERO BAND (Fading Boxes Grid + Sticky 3D Video) ── */}
      <header
        className={cn(
          "relative text-center",
          isPage
            ? "left-1/2 w-screen -translate-x-1/2 pt-24 pb-12 sm:pt-28 sm:pb-16"
            : "mx-auto max-w-4xl pb-8"
        )}
      >
        {isPage ? <InteractiveGridBackdrop /> : null}

        <div
          className={cn(
            "relative z-10 mx-auto",
            isPage ? "max-w-5xl px-4 sm:px-8" : "w-full"
          )}
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-medium">
            {isPage ? (
              <Link
                href={`/projects/${project.slug}`}
                className="group text-showcase-ink-secondary hover:text-showcase-ink inline-flex items-center gap-1 transition-colors"
              >
                <ArrowLeft
                  className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>{project.shortName}</span>
              </Link>
            ) : (
              <span className="text-showcase-accent font-semibold">
                {project.shortName}
              </span>
            )}
            <span className="text-showcase-ink-muted">·</span>
            <span className="text-showcase-ink-muted">{project.year}</span>
            <span className="text-showcase-ink-muted">·</span>
            <span className="text-showcase-ink-muted">{project.role}</span>
          </div>

          <h1
            className={cn(
              "text-showcase-ink mx-auto mt-3.5 font-semibold tracking-[-0.035em] text-balance",
              isPage
                ? "max-w-4xl text-3xl leading-[1.08] sm:text-5xl"
                : "text-2xl leading-[1.15] sm:text-3xl"
            )}
          >
            {narrative ? (
              <>
                {narrative.heroHeadline}{" "}
                <em className="font-display text-showcase-accent text-[1.12em] font-normal italic">
                  {narrative.heroItalic}
                </em>
              </>
            ) : (
              project.name
            )}
          </h1>

          <p className="text-showcase-ink-secondary mx-auto mt-3 max-w-xl text-sm leading-relaxed text-balance sm:text-[15px]">
            {project.tagline}
          </p>

          {/* 3D Scroll-Straightening Sticky Video Runway */}
          <div className="text-left">
            <ScrollTiltVideoStage
              projectName={project.shortName}
              walkthroughSrc={walkthroughSrc}
              captionsUrl={project.walkthroughCaptionsUrl}
              posterImage={heroPoster}
              reelScenes={reelScenes}
              enableScrollTilt={isPage}
              onOpenFullscreen={openInspectorAt}
            />
          </div>
        </div>
      </header>

      {/* ── ACT 1: UNBOXED PETROL ENGINEERING STATS LEDGER ──────────────────── */}
      <div
        className={cn(
          "border-showcase-accent/25 mx-auto grid border-y text-center",
          isPage
            ? "max-w-6xl gap-x-6 gap-y-8 py-10 sm:py-12"
            : "gap-x-4 gap-y-5 py-6",
          stats.length >= 5
            ? "grid-cols-2 sm:grid-cols-5"
            : "grid-cols-2 sm:grid-cols-3"
        )}
      >
        {stats.map((stat, idx) => {
          const centerLastOddOnMobile =
            stats.length % 2 === 1 && idx === stats.length - 1;
          return (
            <div
              key={stat.label}
              className={cn(
                "space-y-1.5",
                centerLastOddOnMobile && "col-span-2 sm:col-span-1"
              )}
            >
              <p className="text-showcase-accent text-2xl font-semibold tracking-[-0.03em] tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-showcase-ink-muted text-xs leading-snug">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* ── ACT 2: SWISS OVERVIEW DOSSIER BAND (Replaces Permanent Right Rail) ── */}
      <section
        aria-label="Project brief and stack overview"
        className={cn(isPage ? "py-16 sm:py-24 lg:py-28" : "py-8")}
      >
        <div className={chapterGrid}>
          <div className={cn(isPage && "lg:col-span-3 lg:pt-2")}>
            <h2 className="text-showcase-accent font-mono text-[11px] font-medium tracking-[0.22em] uppercase">
              Project Brief
            </h2>
          </div>

          <div className={cn("min-w-0", isPage && "lg:col-span-9")}>
            {/* Editorial Lede Summary */}
            <p
              className={cn(
                "text-showcase-ink font-normal",
                isPage
                  ? "max-w-[48ch] text-lg leading-[1.68] sm:text-[21px] sm:leading-[1.64]"
                  : "text-base leading-[1.72]"
              )}
            >
              <EditorialRichText
                text={narrative?.sidebarSummary ?? project.caseStudy.summary}
              />
            </p>

            {/* Segmented 3-Column Hairline Metadata Strip */}
            <dl
              className={cn(
                "grid grid-cols-1 gap-8",
                isPage
                  ? "mt-12 sm:mt-14 sm:grid-cols-3 sm:gap-10"
                  : "mt-8 sm:grid-cols-2"
              )}
            >
              <div className="border-showcase-border border-t pt-4 sm:pt-5">
                <dt className="text-showcase-ink-muted font-mono text-[10.5px] tracking-[0.18em] uppercase">
                  Role
                </dt>
                <dd className="text-showcase-ink mt-2 text-sm leading-relaxed font-medium sm:text-[15px]">
                  {project.role}
                </dd>
              </div>

              <div className="border-showcase-border border-t pt-4 sm:pt-5">
                <dt className="text-showcase-ink-muted font-mono text-[10.5px] tracking-[0.18em] uppercase">
                  Timeline
                </dt>
                <dd className="text-showcase-ink mt-2 font-mono text-sm font-medium tabular-nums sm:text-[15px]">
                  <span>{project.year}</span>
                  {isPage ? (
                    <div className="mt-3">
                      <ProjectMetricsBar slug={project.slug} />
                    </div>
                  ) : null}
                </dd>
              </div>

              {isPage ? (
                <div className="border-showcase-border border-t pt-4 sm:pt-5">
                  <dt className="text-showcase-ink-muted font-mono text-[10.5px] tracking-[0.18em] uppercase">
                    Links
                  </dt>
                  <dd className="mt-2.5 flex flex-col items-start gap-2 text-sm">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("outbound_link_clicked", {
                            target: "live_demo",
                            location: "case_study_reader",
                            slug: project.slug,
                          })
                        }
                        className="group text-showcase-ink hover:text-showcase-accent inline-flex items-center gap-1.5 font-medium transition-colors"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight
                          className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("outbound_link_clicked", {
                            target: "source_repo",
                            location: "case_study_reader",
                            slug: project.slug,
                          })
                        }
                        className="group text-showcase-ink-secondary hover:text-showcase-ink inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>Source on GitHub</span>
                        <ArrowUpRight
                          className="size-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}

                    <Link
                      href={`/projects/${project.slug}`}
                      className="group text-showcase-ink-muted hover:text-showcase-ink inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                    >
                      <ArrowLeft
                        className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span>Interactive gallery</span>
                    </Link>
                  </dd>
                </div>
              ) : null}
            </dl>

            {/* Full-Width Untruncated Core Stack Strip */}
            <div className="border-showcase-border mt-10 border-t pt-6 sm:mt-12">
              <p className="text-showcase-ink-muted mb-3 font-mono text-[10.5px] tracking-[0.2em] uppercase">
                Core Stack
              </p>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 leading-snug">
                {project.stack.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    <span className="unified-nav-link text-showcase-ink/90 hover:text-showcase-accent cursor-default !py-0.5 text-[13.5px] font-medium tracking-[-0.01em]">
                      {tech}
                    </span>
                    {idx < project.stack.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="text-showcase-accent/45 font-mono text-xs select-none"
                      >
                        /
                      </span>
                    ) : null}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACT 3: 01 / THE CHALLENGE + 2-COLUMN HAIRLINE OBJECTIVES GRID ───── */}
      <section
        id="challenge"
        className={cn(
          "border-showcase-border scroll-mt-24 border-t",
          chapterSpacing
        )}
      >
        <div className={chapterGrid}>
          <ChapterMarginHeader
            index="01"
            title="The Challenge"
            isPage={isPage}
          />

          <div className={cn("min-w-0", isPage && "lg:col-span-9")}>
            <div className="text-showcase-ink-secondary max-w-[58ch] space-y-6 text-base leading-[1.88] sm:text-[17.5px]">
              {challengeParagraphs.map((paragraph) => (
                <p key={paragraph}>
                  <EditorialRichText text={paragraph} />
                </p>
              ))}
            </div>

            {goals.length > 0 ? (
              <div className="mt-14 sm:mt-16">
                <p className="text-showcase-ink-muted mb-6 font-mono text-[11px] tracking-[0.2em] uppercase">
                  Key Objectives
                </p>
                <ol
                  className={cn(
                    "grid grid-cols-1 gap-x-12 gap-y-10",
                    isPage && "sm:grid-cols-2"
                  )}
                >
                  {goals.map((goal, idx) => (
                    <li
                      key={goal}
                      className="border-showcase-border space-y-2.5 border-t pt-5"
                    >
                      <span className="text-showcase-accent block font-mono text-xs font-medium tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="text-showcase-ink-secondary text-sm leading-[1.78] sm:text-[15.5px]">
                        <EditorialRichText text={goal} />
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ── ACT 4: STANDALONE FULL-WIDTH PULL-QUOTE INTERLUDE (Exhale #1) ──── */}
      {keyTakeaway ? (
        <section
          aria-label="Key architectural takeaway"
          className={cn(
            "border-showcase-border border-t text-center",
            isPage ? "py-20 sm:py-28 lg:py-36" : "py-10"
          )}
        >
          <span
            aria-hidden="true"
            className="bg-showcase-accent mx-auto mb-8 block h-px w-12"
          />
          <blockquote className="mx-auto max-w-4xl px-2">
            <p
              className={cn(
                "font-display text-showcase-ink font-normal tracking-[-0.015em] text-balance italic",
                isPage
                  ? "text-2xl leading-[1.3] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.22]"
                  : "text-xl leading-[1.35]"
              )}
            >
              &ldquo;{keyTakeaway}&rdquo;
            </p>
          </blockquote>
        </section>
      ) : null}

      {/* ── ACT 5: 02 / THE APPROACH + FULL-WIDTH BREAKOUT FIGURE 1 ────────── */}
      <section
        id="approach"
        className={cn(
          "border-showcase-border scroll-mt-24 border-t",
          chapterSpacing
        )}
      >
        <div className={chapterGrid}>
          <ChapterMarginHeader
            index="02"
            title="The Approach"
            isPage={isPage}
          />

          <div className={cn("min-w-0", isPage && "lg:col-span-9")}>
            <div className="text-showcase-ink-secondary max-w-[58ch] space-y-6 text-base leading-[1.88] sm:text-[17.5px]">
              {approachParagraphs.map((paragraph) => (
                <p key={paragraph}>
                  <EditorialRichText text={paragraph} />
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Breakout Figure 1 (Visual Exhale #2) */}
        {narrative?.approachFigure ? (
          <figure className={cn(isPage ? "mt-16 sm:mt-24" : "mt-8")}>
            <button
              type="button"
              onClick={() => openInspectorAt(approachFigureIndex)}
              aria-label={`Inspect ${narrative.approachFigure.title} fullscreen`}
              className="group border-showcase-border bg-showcase-surface relative block w-full cursor-pointer overflow-hidden rounded-xl border text-left"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={narrative.approachFigure.image}
                  alt={narrative.approachFigure.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 94vw, 1152px"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              </div>
              <span className="bg-cta-primary-bg/90 text-cta-primary-fg pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-medium opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                <span>Inspect</span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <strong className="text-showcase-ink shrink-0 text-xs font-medium sm:text-[13px]">
                {narrative.approachFigure.title}
              </strong>
              <span className="text-showcase-ink-muted max-w-2xl text-xs leading-relaxed sm:text-right sm:text-[13px]">
                {narrative.approachFigure.caption}
              </span>
            </figcaption>
          </figure>
        ) : null}
      </section>

      {/* ── ACT 6: 03 / ARCHITECTURE & STACK + FULL-WIDTH FLOWCHART & TABLE ── */}
      <section
        id="architecture"
        className={cn(
          "border-showcase-border scroll-mt-24 border-t",
          chapterSpacing
        )}
      >
        <div className={chapterGrid}>
          <ChapterMarginHeader
            index="03"
            title="Architecture & Stack"
            isPage={isPage}
          />

          <div className={cn("min-w-0", isPage && "lg:col-span-9")}>
            {narrative?.architectureIntro ? (
              <p className="text-showcase-ink-secondary max-w-[58ch] text-base leading-[1.88] sm:text-[17.5px]">
                <EditorialRichText text={narrative.architectureIntro} />
              </p>
            ) : null}
          </div>
        </div>

        {/* Full-Width Open-Canvas Architecture Flowchart + Textured Spec Table */}
        <div
          className={cn(
            isPage
              ? "mt-14 space-y-14 sm:mt-20 sm:space-y-16"
              : "mt-8 space-y-8"
          )}
        >
          <div className="border-showcase-border w-full overflow-x-auto border-y py-10 sm:py-12">
            <svg
              viewBox="0 0 744 234"
              className="mx-auto h-auto w-full max-w-5xl min-w-[560px]"
              role="img"
              aria-label={`${project.shortName} system architecture flowchart`}
            >
              <defs>
                <marker
                  id={`cs-arrow-${project.slug}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 1.5 L 9 5 L 0 8.5 z"
                    fill="var(--showcase-accent)"
                  />
                </marker>
              </defs>

              {project.caseStudy.architectureEdges.map((edge) => {
                const fromNode = nodeMap.get(edge.from);
                const toNode = nodeMap.get(edge.to);
                if (!fromNode || !toNode) return null;
                const start = nodeCoordinates(fromNode);
                const end = nodeCoordinates(toNode);
                const x1 = start.x + 194;
                const y1 = start.y + 34;
                const x2 = end.x - 5;
                const y2 = end.y + 34;
                const midX = (x1 + x2) / 2;
                const d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;

                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <path
                      d={d}
                      fill="none"
                      stroke="var(--showcase-accent)"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      markerEnd={`url(#cs-arrow-${project.slug})`}
                    />
                    {edge.label ? (
                      <text
                        x={midX}
                        y={(y1 + y2) / 2 - 8}
                        textAnchor="middle"
                        fill="var(--showcase-ink-muted)"
                        fontSize="11"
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
                      width="194"
                      height="68"
                      rx="10"
                      fill="var(--showcase-surface-muted)"
                      stroke="var(--showcase-border)"
                      strokeWidth="1.2"
                    />
                    <text
                      x="16"
                      y="28"
                      fill="var(--showcase-ink)"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="var(--font-sans)"
                    >
                      {node.label}
                    </text>
                    <text
                      x="16"
                      y="49"
                      fill="var(--showcase-ink-secondary)"
                      fontSize="11"
                      fontFamily="var(--font-mono)"
                    >
                      {node.sublabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <ArchitectureSpecTable rows={specTable} />
        </div>
      </section>

      {/* ── ACT 7: 04 / KEY DECISIONS + HAIRLINE TRIPTYCH + BREAKOUT FIGURE 2 ─ */}
      {tradeOffs.length > 0 ? (
        <section
          id="decisions"
          className={cn(
            "border-showcase-border scroll-mt-24 border-t",
            chapterSpacing
          )}
        >
          <div className={chapterGrid}>
            <ChapterMarginHeader
              index="04"
              title="Key Decisions"
              isPage={isPage}
            />

            <div className={cn("min-w-0", isPage && "lg:col-span-9")}>
              {narrative?.decisionsIntro ? (
                <p className="text-showcase-ink-secondary max-w-[58ch] text-base leading-[1.88] sm:text-[17.5px]">
                  <EditorialRichText text={narrative.decisionsIntro} />
                </p>
              ) : null}
            </div>
          </div>

          {/* Balanced Full-Width Hairline Triptych / 2-Column Grid */}
          <div
            className={cn(
              "grid grid-cols-1 gap-x-10 gap-y-12",
              isPage
                ? tradeOffs.length === 3
                  ? "mt-14 sm:mt-16 md:grid-cols-3"
                  : "mt-14 sm:mt-16 md:grid-cols-2"
                : "mt-8"
            )}
          >
            {tradeOffs.map((item, idx) => (
              <div
                key={item.title}
                className="border-showcase-border flex flex-col border-t pt-6"
              >
                <span className="text-showcase-accent font-mono text-xs font-medium tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-showcase-ink mt-2.5 text-lg font-semibold tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="text-showcase-ink-secondary mt-3 text-[15px] leading-[1.78]">
                  <EditorialRichText text={item.decision} />
                </p>
                <p className="border-showcase-border text-showcase-ink mt-5 border-t pt-4 text-sm leading-relaxed">
                  <span className="text-showcase-accent font-medium">
                    Outcome:
                  </span>{" "}
                  <EditorialRichText text={item.impact} />
                </p>
              </div>
            ))}
          </div>

          {/* Full-Width Breakout Figure 2 (Visual Exhale #4) */}
          {narrative?.decisionsFigure ? (
            <figure className={cn(isPage ? "mt-16 sm:mt-24" : "mt-8")}>
              <button
                type="button"
                onClick={() => openInspectorAt(decisionsFigureIndex)}
                aria-label={`Inspect ${narrative.decisionsFigure.title} fullscreen`}
                className="group border-showcase-border bg-showcase-surface relative block w-full cursor-pointer overflow-hidden rounded-xl border text-left"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={narrative.decisionsFigure.image}
                    alt={narrative.decisionsFigure.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 94vw, 1152px"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
                <span className="bg-cta-primary-bg/90 text-cta-primary-fg pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-medium opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                  <span>Inspect</span>
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <strong className="text-showcase-ink shrink-0 text-xs font-medium sm:text-[13px]">
                  {narrative.decisionsFigure.title}
                </strong>
                <span className="text-showcase-ink-muted max-w-2xl text-xs leading-relaxed sm:text-right sm:text-[13px]">
                  {narrative.decisionsFigure.caption}
                </span>
              </figcaption>
            </figure>
          ) : null}
        </section>
      ) : null}

      {/* ── ACT 8: 05 / THE RESULTS + 2-COLUMN HAIRLINE OUTCOMES GRID ──────── */}
      <section
        id="results"
        className={cn(
          "border-showcase-border scroll-mt-24 border-t",
          chapterSpacing
        )}
      >
        <div className={chapterGrid}>
          <ChapterMarginHeader index="05" title="The Results" isPage={isPage} />

          <div className={cn("min-w-0", isPage && "lg:col-span-9")}>
            {narrative?.resultsIntro ? (
              <p className="text-showcase-ink-secondary max-w-[58ch] text-base leading-[1.88] sm:text-[17.5px]">
                <EditorialRichText text={narrative.resultsIntro} />
              </p>
            ) : null}

            <ul
              className={cn(
                "mt-12 grid grid-cols-1 gap-x-12 gap-y-10",
                isPage && "sm:grid-cols-2"
              )}
            >
              {resultBullets.map((item, idx) => (
                <li
                  key={item}
                  className="border-showcase-border space-y-2.5 border-t pt-5"
                >
                  <span className="text-showcase-accent block font-mono text-xs font-medium tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-showcase-ink-secondary text-sm leading-[1.78] sm:text-[15.5px]">
                    <EditorialRichText text={item} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── ACT 9: 3D CONCAVE CURVED CASE STUDY CAROUSEL (Lazy Chunk) ──────── */}
      {isPage && otherProjects.length > 0 ? (
        <DynamicCaseStudyCarousel3D
          currentSlug={project.slug}
          projects={otherProjects}
        />
      ) : null}

      {/* ── OPEN-AIR HAIRLINE CLOSING CTA ──────────────────────────────────── */}
      {isPage ? (
        <section className="border-showcase-border border-t py-20 text-center sm:py-28">
          <p className="text-showcase-ink-muted font-mono text-[11px] tracking-[0.2em] uppercase">
            Available for Lead Frontend &amp; Full-Stack Roles
          </p>
          <h2 className="text-showcase-ink mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Have a product or system to{" "}
            <em className="font-display text-showcase-accent text-[1.12em] font-normal italic">
              architect &amp; ship?
            </em>
          </h2>
          <p className="text-showcase-ink-secondary mx-auto mt-3.5 max-w-xl text-sm leading-relaxed sm:text-base">
            Let&apos;s talk architecture, performance, and motion craft — I
            reply personally within one business day.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Start a Conversation</span>
              <span className="classic-arrow-swap" aria-hidden="true">
                <ArrowUpRight className="size-3.5" strokeWidth={2} />
                <ArrowUpRight className="size-3.5" strokeWidth={2} />
              </span>
            </Link>
            <Link
              href={`/projects/${project.slug}`}
              className="group text-showcase-ink-secondary hover:text-showcase-ink inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium transition-colors"
            >
              <ArrowLeft
                className="size-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Interactive Stage</span>
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );

  return (
    <>
      {mode === "window" ? (
        <div className="bg-showcase-bg text-showcase-ink relative h-full overflow-y-auto px-5 py-6 sm:px-8">
          {articleContent}
        </div>
      ) : (
        <div className="relative">{articleContent}</div>
      )}

      {inspectorState.open ? (
        <DynamicFullscreenImageInspector
          key={inspectorState.key}
          isOpen={inspectorState.open}
          projectName={project.shortName}
          slides={inspectorSlides}
          initialIndex={inspectorState.initialIndex}
          onClose={() =>
            setInspectorState((prev) => ({ ...prev, open: false }))
          }
        />
      ) : null}
    </>
  );
}
