"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  FullscreenImageInspector,
  type InspectorSlide,
} from "@/features/safari/components/fullscreen-image-inspector";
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
import { cn } from "@/lib/utils";
import type { ArchitectureNode, PortfolioProject } from "@/types";

export interface CaseStudyReaderProps {
  project: PortfolioProject;
  mode: "window" | "page";
}

function nodeCoordinates(node: ArchitectureNode): { x: number; y: number } {
  const xMap: Record<0 | 1 | 2, number> = { 0: 16, 1: 274, 2: 532 };
  const yMap: Record<0 | 1, number> = { 0: 24, 1: 146 };
  return { x: xMap[node.column], y: yMap[node.row] };
}

/**
 * Cardless Luxury Editorial Monograph (`/projects/[slug]/case-study` & macOS window):
 * - Full-bleed Hero Band with dimmed + hover-glow boxes grid fading seamlessly out
 *   before the story begins
 * - Tight editorial headline/subtitle directly above the sticky 3D scroll-straightening
 *   video runway (`17deg -> 0deg`)
 * - 100% cardless body: hairline-numbered objectives, left-ruled italic thesis callout,
 *   open-canvas architecture diagram + hairline table, frameless floating inline figures,
 *   borderless sticky Summary margin rail, and open-air closing CTA
 */
export function CaseStudyReader({ project, mode }: CaseStudyReaderProps) {
  const [inspectorState, setInspectorState] = useState<{
    open: boolean;
    initialIndex: number;
    key: number;
  }>({ open: false, initialIndex: 0, key: 0 });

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

  const articleContent = (
    <div
      className={cn(
        "pb-12",
        isPage ? "space-y-16 sm:space-y-20" : "space-y-10"
      )}
    >
      {/* ── FULL-BLEED HERO BAND (Hero-Only Fading Boxes Grid + Sticky 3D Video) ─ */}
      <header
        className={cn(
          "relative text-center",
          isPage
            ? "left-1/2 w-screen -translate-x-1/2 pt-24 pb-8 sm:pt-28 sm:pb-12"
            : "mx-auto max-w-4xl"
        )}
      >
        {/* Dimmed + Radial Hover-Glow Boxes Strictly on Hero, Fading Smoothly Out */}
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

      {/* Clean Unboxed Engineering Ledger Strip (Pure Canvas Below Hero Fade) */}
      <div
        className={cn(
          "border-showcase-border mx-auto grid max-w-5xl gap-x-6 gap-y-6 border-y py-8 text-center",
          stats.length >= 5
            ? "grid-cols-2 sm:grid-cols-5"
            : "grid-cols-2 sm:grid-cols-3"
        )}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="space-y-1">
            <p className="text-showcase-ink text-2xl font-semibold tracking-[-0.03em] tabular-nums sm:text-3xl">
              {stat.value}
            </p>
            <p className="text-showcase-ink-muted text-xs leading-snug">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* ── 2-COLUMN CARDLESS MONOGRAPH BODY (Prose Left · Borderless Summary Rail Right) ── */}
      <div
        className={cn(
          "grid gap-12 lg:gap-16",
          isPage ? "lg:grid-cols-12 lg:items-start" : "grid-cols-1"
        )}
      >
        {/* LEFT COLUMN: Story-First Editorial Monograph */}
        <article
          className={cn(
            "min-w-0 space-y-16",
            isPage ? "lg:col-span-8 lg:pr-2" : ""
          )}
        >
          {/* The Challenge + Hairline-Numbered Objectives */}
          <section id="challenge" className="scroll-mt-24 space-y-6">
            <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              The Challenge
            </h2>

            <div className="text-showcase-ink-secondary max-w-[66ch] space-y-4 text-base leading-[1.8] sm:text-[17px]">
              {challengeParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {goals.length > 0 ? (
              <div className="max-w-[66ch] pt-3">
                <p className="text-showcase-ink-muted mb-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                  Key Objectives
                </p>
                <ol className="divide-showcase-border border-showcase-border divide-y border-y">
                  {goals.map((goal, idx) => (
                    <li
                      key={goal}
                      className="flex items-baseline gap-4 py-3.5 text-sm leading-relaxed sm:text-[15.5px]"
                    >
                      <span className="text-showcase-accent shrink-0 font-mono text-xs tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-showcase-ink-secondary">
                        {goal}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {/* Borderless Left-Ruled Editorial Pull-Quote for Executive Scanning */}
            {keyTakeaway ? (
              <blockquote className="border-showcase-accent max-w-[62ch] border-l-2 py-1 pl-6">
                <p className="font-display text-showcase-ink text-xl leading-[1.35] font-normal italic sm:text-2xl">
                  &ldquo;{keyTakeaway}&rdquo;
                </p>
              </blockquote>
            ) : null}
          </section>

          {/* The Approach + Frameless Inline Figure 1 */}
          <section id="approach" className="scroll-mt-24 space-y-6">
            <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              The Approach
            </h2>

            <div className="text-showcase-ink-secondary max-w-[66ch] space-y-4 text-base leading-[1.8] sm:text-[17px]">
              {approachParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {narrative?.approachFigure ? (
              <figure className="pt-3">
                <button
                  type="button"
                  onClick={() => openInspectorAt(1)}
                  aria-label={`Inspect ${narrative.approachFigure.title} fullscreen`}
                  className="group inspector-plate relative block w-full cursor-pointer overflow-hidden rounded-xl text-left"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={narrative.approachFigure.image}
                      alt={narrative.approachFigure.title}
                      fill
                      sizes="(max-width: 1024px) 94vw, 760px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </div>
                  <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    <span>Inspect</span>
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="text-showcase-ink-muted mt-3.5 text-xs leading-relaxed sm:text-[13px]">
                  <strong className="text-showcase-ink font-medium">
                    {narrative.approachFigure.title}
                  </strong>{" "}
                  — {narrative.approachFigure.caption}
                </figcaption>
              </figure>
            ) : null}
          </section>

          {/* System Architecture: Open-Canvas Flowchart + Hairline Spec Table */}
          <section id="architecture" className="scroll-mt-24 space-y-6">
            <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              Architecture &amp; Stack
            </h2>

            {narrative?.architectureIntro ? (
              <p className="text-showcase-ink-secondary max-w-[66ch] text-base leading-[1.8] sm:text-[17px]">
                {narrative.architectureIntro}
              </p>
            ) : null}

            {/* Open-Canvas Architecture Diagram (Zero Outer Card Box) */}
            <div className="border-showcase-border w-full overflow-x-auto border-y py-6">
              <svg
                viewBox="0 0 744 234"
                className="h-auto w-full min-w-[560px]"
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

            {/* Luxury Editorial Architecture Specification Ledger */}
            {specTable.length > 0 ? (
              <div className="w-full overflow-x-auto pt-3">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="border-showcase-border border-b">
                      <th
                        scope="col"
                        className="text-showcase-ink-muted w-[24%] pr-4 pb-3.5 font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase"
                      >
                        Layer
                      </th>
                      <th
                        scope="col"
                        className="text-showcase-ink-muted w-[30%] px-4 pb-3.5 font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase"
                      >
                        Technologies
                      </th>
                      <th
                        scope="col"
                        className="text-showcase-ink-muted w-[46%] pb-3.5 pl-4 font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase"
                      >
                        Engineering Scope
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-showcase-border border-showcase-border divide-y border-b">
                    {specTable.map((row, rowIdx) => {
                      const techItems = row.technology
                        .split("·")
                        .map((item) => item.trim())
                        .filter(Boolean);

                      return (
                        <tr
                          key={row.layer}
                          className="group hover:bg-showcase-ink/[0.025] transition-colors duration-200"
                        >
                          <td className="py-5 pr-4 align-top">
                            <div className="flex items-baseline gap-2.5">
                              <span className="text-showcase-accent/80 font-mono text-[11px] tabular-nums">
                                {String(rowIdx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-showcase-ink text-[15px] font-semibold tracking-[-0.015em]">
                                {row.layer}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-5 align-top">
                            <ul className="space-y-1 font-mono text-xs leading-relaxed">
                              {techItems.map((tech, techIdx) => (
                                <li
                                  key={tech}
                                  className={
                                    techIdx === 0
                                      ? "text-showcase-ink font-medium"
                                      : "text-showcase-ink-muted"
                                  }
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="text-showcase-ink-secondary py-5 pl-4 align-top text-sm leading-[1.72]">
                            {row.purpose}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>

          {/* Key Decisions + Frameless Inline Figure 2 */}
          {tradeOffs.length > 0 ? (
            <section id="decisions" className="scroll-mt-24 space-y-6">
              <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
                Key Decisions
              </h2>

              {narrative?.decisionsIntro ? (
                <p className="text-showcase-ink-secondary max-w-[66ch] text-base leading-[1.8] sm:text-[17px]">
                  {narrative.decisionsIntro}
                </p>
              ) : null}

              <div className="divide-showcase-border border-showcase-border max-w-[66ch] divide-y border-y">
                {tradeOffs.map((item) => (
                  <div key={item.title} className="space-y-2 py-5">
                    <h3 className="text-showcase-ink text-lg font-semibold tracking-[-0.015em]">
                      {item.title}
                    </h3>
                    <p className="text-showcase-ink-secondary text-base leading-[1.74]">
                      {item.decision}
                    </p>
                    <p className="text-showcase-ink text-sm leading-relaxed">
                      <span className="text-showcase-accent font-medium">
                        Outcome:
                      </span>{" "}
                      {item.impact}
                    </p>
                  </div>
                ))}
              </div>

              {narrative?.decisionsFigure ? (
                <figure className="pt-3">
                  <button
                    type="button"
                    onClick={() => openInspectorAt(2)}
                    aria-label={`Inspect ${narrative.decisionsFigure.title} fullscreen`}
                    className="group inspector-plate relative block w-full cursor-pointer overflow-hidden rounded-xl text-left"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={narrative.decisionsFigure.image}
                        alt={narrative.decisionsFigure.title}
                        fill
                        sizes="(max-width: 1024px) 94vw, 760px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </div>
                    <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                      <span>Inspect</span>
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </span>
                  </button>
                  <figcaption className="text-showcase-ink-muted mt-3.5 text-xs leading-relaxed sm:text-[13px]">
                    <strong className="text-showcase-ink font-medium">
                      {narrative.decisionsFigure.title}
                    </strong>{" "}
                    — {narrative.decisionsFigure.caption}
                  </figcaption>
                </figure>
              ) : null}
            </section>
          ) : null}

          {/* The Results */}
          <section id="results" className="scroll-mt-24 space-y-6">
            <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              The Results
            </h2>

            {narrative?.resultsIntro ? (
              <p className="text-showcase-ink-secondary max-w-[66ch] text-base leading-[1.8] sm:text-[17px]">
                {narrative.resultsIntro}
              </p>
            ) : null}

            <ul className="divide-showcase-border border-showcase-border max-w-[66ch] divide-y border-y">
              {resultBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 py-4 text-sm leading-relaxed sm:text-[16px]"
                >
                  <span
                    aria-hidden="true"
                    className="text-showcase-accent shrink-0 font-mono text-xs"
                  >
                    —
                  </span>
                  <span className="text-showcase-ink-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* RIGHT COLUMN (Page Mode): Swiss Editorial Margin Dossier (Zero Cards) */}
        {isPage ? (
          <aside className="border-showcase-border space-y-8 border-t pt-6 lg:sticky lg:top-24 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-9">
            {/* Project Brief */}
            <div className="space-y-3">
              <h2 className="text-showcase-accent font-mono text-[10.5px] font-medium tracking-[0.22em] uppercase">
                Project Brief
              </h2>
              <p className="text-showcase-ink/85 text-[15px] leading-[1.75] font-normal">
                {narrative?.sidebarSummary ?? project.caseStudy.summary}
              </p>
            </div>

            {/* Clean Metadata Ledger */}
            <dl className="border-showcase-border space-y-4 border-t pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-showcase-ink-muted font-mono text-[10.5px] tracking-[0.16em] uppercase">
                  Role
                </dt>
                <dd className="text-showcase-ink text-right text-sm font-medium">
                  {project.role}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-showcase-ink-muted font-mono text-[10.5px] tracking-[0.16em] uppercase">
                  Year
                </dt>
                <dd className="text-showcase-ink text-right font-mono text-sm font-medium tabular-nums">
                  {project.year}
                </dd>
              </div>
            </dl>

            {/* Structured 2-Column Stack List (Zero Grey Pill Chips) */}
            <div className="border-showcase-border space-y-3 border-t pt-6">
              <p className="text-showcase-ink-muted font-mono text-[10.5px] tracking-[0.18em] uppercase">
                Core Stack
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="text-showcase-ink-secondary flex items-baseline gap-2 font-mono text-xs leading-snug"
                  >
                    <span
                      aria-hidden="true"
                      className="text-showcase-accent/70 text-[10px]"
                    >
                      ·
                    </span>
                    <span className="truncate">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quiet Metrics & Direct Actions */}
            <div className="border-showcase-border space-y-5 border-t pt-6">
              <ProjectMetricsBar slug={project.slug} />

              <div className="flex flex-col items-start gap-2.5 text-sm">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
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
                    className="group text-showcase-ink-secondary hover:text-showcase-ink inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Source on GitHub</span>
                    <ArrowUpRight
                      className="size-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}

                <Link
                  href={`/projects/${project.slug}`}
                  className="group text-showcase-ink-muted hover:text-showcase-ink mt-1 inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                >
                  <ArrowLeft
                    className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>Return to interactive gallery</span>
                </Link>
              </div>
            </div>
          </aside>
        ) : null}
      </div>

      {/* ── OPEN-AIR HAIRLINE CLOSING CTA (Zero Outer Card Box) ─────────────── */}
      {isPage ? (
        <section className="border-showcase-border border-t pt-16 pb-4 text-center sm:pt-24 sm:pb-6">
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

      <FullscreenImageInspector
        key={inspectorState.key}
        isOpen={inspectorState.open}
        projectName={project.shortName}
        slides={inspectorSlides}
        initialIndex={inspectorState.initialIndex}
        onClose={() => setInspectorState((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}
