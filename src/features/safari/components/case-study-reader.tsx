"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from "lucide-react";
import {
  FullscreenImageInspector,
  type InspectorSlide,
} from "@/features/safari/components/fullscreen-image-inspector";
import { ProjectMetricsBar } from "@/features/safari/components/project-metrics-bar";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import { cn } from "@/lib/utils";
import type { ArchitectureNode, PortfolioProject } from "@/types";

export interface CaseStudyReaderProps {
  project: PortfolioProject;
  otherProjects?: readonly PortfolioProject[];
  mode: "window" | "page";
}

interface TocItem {
  id: string;
  label: string;
}

const TOC_ITEMS: readonly TocItem[] = [
  { id: "challenge", label: "The Challenge" },
  { id: "approach", label: "The Approach" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Key Decisions" },
  { id: "results", label: "The Results" },
];

function nodeCoordinates(node: ArchitectureNode): { x: number; y: number } {
  const xMap: Record<0 | 1 | 2, number> = { 0: 16, 1: 274, 2: 532 };
  const yMap: Record<0 | 1, number> = { 0: 24, 1: 146 };
  return { x: xMap[node.column], y: yMap[node.row] };
}

/**
 * Editorial Narrative Case Study Reader (`/projects/[slug]/case-study` & macOS window).
 * Modeled on calm, high-readability editorial storytelling:
 * - Centered hero headline + category tags + unboxed large stats + full-width hero visual
 * - Prose-first 16–17px left reading column with inline figures, full-width SVG flowchart &
 *   borderless hairline spec table (zero stacked cards, zero mono-uppercase template noise)
 * - Sticky right Summary card, quiet TOC, and Other Case Studies rail
 * - Soft-tinted end CTA banner routing directly to `/contact`
 */
export function CaseStudyReader({
  project,
  otherProjects = [],
  mode,
}: CaseStudyReaderProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>("challenge");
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

  useEffect(() => {
    if (mode !== "page") return;
    const sections = TOC_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        }
      },
      { rootMargin: "-22% 0px -64% 0px", threshold: 0.05 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mode]);

  const nodeMap = new Map(
    project.caseStudy.architectureNodes.map((n) => [n.id, n])
  );
  const specTable = project.caseStudy.specTable ?? [];
  const tradeOffs = project.caseStudy.tradeOffs ?? [];
  const isPage = mode === "page";

  const stats = narrative?.stats ?? project.caseStudy.metrics;
  const tags = narrative?.tags ?? project.stack.slice(0, 4);
  const challengeParagraphs = narrative?.challenge ?? [
    project.caseStudy.problem,
  ];
  const goals = narrative?.goals ?? [];
  const approachParagraphs = narrative?.approach ?? [
    project.caseStudy.solution,
  ];
  const resultBullets = narrative?.results ?? project.caseStudy.highlights;

  const openInspectorAt = (index: number) => {
    setInspectorState((prev) => ({
      open: true,
      initialIndex: Math.max(0, Math.min(inspectorSlides.length - 1, index)),
      key: prev.key + 1,
    }));
  };

  const articleContent = (
    <div className={cn("pb-12", isPage ? "space-y-16" : "space-y-10")}>
      {/* ── CENTERED EDITORIAL HERO (Nectar / Bloomberg Benchmark) ──────────── */}
      <header className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 text-xs font-medium">
          <span className="text-showcase-accent font-semibold">
            {project.shortName}
          </span>
          <span className="text-showcase-ink-muted">·</span>
          <span className="text-showcase-ink-muted">{project.year}</span>
          <span className="text-showcase-ink-muted">·</span>
          <span className="text-showcase-ink-secondary">{project.role}</span>
        </div>

        <h1
          className={cn(
            "text-showcase-ink mx-auto mt-4 font-semibold tracking-[-0.03em] text-balance",
            isPage
              ? "max-w-3xl text-3xl leading-[1.12] sm:text-5xl"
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

        {/* Subtle Category Tags */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="border-showcase-border bg-showcase-surface text-showcase-ink-secondary rounded-full border px-3 py-1 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Unboxed Large Stat Numerals (Zero Card Boxes) */}
        <div
          className={cn(
            "mx-auto mt-10 grid max-w-4xl gap-x-6 gap-y-6",
            stats.length >= 5
              ? "grid-cols-2 sm:grid-cols-5"
              : "grid-cols-2 sm:grid-cols-3"
          )}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-showcase-ink text-3xl font-semibold tracking-[-0.03em] tabular-nums sm:text-4xl">
                {stat.value}
              </p>
              <p className="text-showcase-ink-muted text-xs leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Full-Width Hero Visual / Walkthrough Video Slot */}
        <div className="mt-10 text-left">
          <div className="showcase-print-mat rounded-2xl">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px]">
              {walkthroughSrc ? (
                <video
                  src={walkthroughSrc}
                  poster={heroPoster}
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
              ) : (
                <button
                  type="button"
                  onClick={() => openInspectorAt(0)}
                  aria-label={`Inspect ${project.shortName} hero screen fullscreen`}
                  className="group relative block h-full w-full cursor-pointer text-left"
                >
                  <Image
                    src={heroPoster}
                    alt={project.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 94vw, 920px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                  <span className="border-showcase-border bg-showcase-surface/90 text-showcase-ink absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Expand className="size-3.5" aria-hidden="true" />
                    <span>Inspect Fullscreen</span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── 2-COLUMN NARRATIVE BODY (Prose Left · Sticky Summary & Related Right) ── */}
      <div
        className={cn(
          "grid gap-12",
          isPage ? "lg:grid-cols-12 lg:items-start" : "grid-cols-1"
        )}
      >
        {/* LEFT COLUMN: Clean Story-First Editorial Prose */}
        <article
          className={cn(
            "min-w-0 space-y-14",
            isPage ? "lg:col-span-8 lg:pr-4" : ""
          )}
        >
          {/* The Challenge + Numbered Goals */}
          <section id="challenge" className="scroll-mt-24 space-y-5">
            <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              The Challenge
            </h2>

            <div className="text-showcase-ink-secondary max-w-[68ch] space-y-4 text-base leading-[1.78] sm:text-[17px]">
              {challengeParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {goals.length > 0 ? (
              <div className="max-w-[68ch] space-y-3 pt-2">
                <p className="text-showcase-ink text-sm font-semibold">
                  Key objectives going into the build:
                </p>
                <ol className="text-showcase-ink-secondary list-decimal space-y-2.5 pl-5 text-base leading-[1.7] sm:text-[16.5px]">
                  {goals.map((goal) => (
                    <li key={goal} className="pl-1">
                      {goal}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </section>

          {/* The Approach + Inline Figure 1 */}
          <section id="approach" className="scroll-mt-24 space-y-5">
            <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              The Approach
            </h2>

            <div className="text-showcase-ink-secondary max-w-[68ch] space-y-4 text-base leading-[1.78] sm:text-[17px]">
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
                  className="group showcase-print-mat block w-full cursor-pointer rounded-xl text-left"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px]">
                    <Image
                      src={narrative.approachFigure.image}
                      alt={narrative.approachFigure.title}
                      fill
                      sizes="(max-width: 1024px) 94vw, 720px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                  </div>
                </button>
                <figcaption className="text-showcase-ink-muted mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs leading-relaxed sm:text-[13px]">
                  <span>
                    <strong className="text-showcase-ink font-medium">
                      {narrative.approachFigure.title}
                    </strong>{" "}
                    — {narrative.approachFigure.caption}
                  </span>
                </figcaption>
              </figure>
            ) : null}
          </section>

          {/* System Architecture: Full-Width Flowchart + Borderless Hairline Table */}
          <section id="architecture" className="scroll-mt-24 space-y-6">
            <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              Architecture &amp; Stack
            </h2>

            {narrative?.architectureIntro ? (
              <p className="text-showcase-ink-secondary max-w-[68ch] text-base leading-[1.78] sm:text-[17px]">
                {narrative.architectureIntro}
              </p>
            ) : null}

            {/* Clean Full-Column SVG Flowchart */}
            <div className="border-showcase-border bg-showcase-surface/75 w-full overflow-x-auto rounded-xl border p-5 sm:p-6">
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

            {/* Clean Hairline Spec Table (Zero Outer Card Box · Readable 14px) */}
            {specTable.length > 0 ? (
              <div className="w-full overflow-x-auto pt-2">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-showcase-border border-b">
                      <th className="text-showcase-ink-muted py-3 pr-4 text-xs font-semibold">
                        Layer
                      </th>
                      <th className="text-showcase-ink-muted px-4 py-3 text-xs font-semibold">
                        Technology
                      </th>
                      <th className="text-showcase-ink-muted py-3 pl-4 text-xs font-semibold">
                        Responsibility
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-showcase-border divide-y">
                    {specTable.map((row) => (
                      <tr key={row.layer}>
                        <td className="text-showcase-ink py-4 pr-4 align-top font-semibold whitespace-nowrap">
                          {row.layer}
                        </td>
                        <td className="text-showcase-accent px-4 py-4 align-top font-mono text-[13px] leading-relaxed">
                          {row.technology}
                        </td>
                        <td className="text-showcase-ink-secondary py-4 pl-4 align-top leading-relaxed">
                          {row.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>

          {/* Key Decisions + Inline Figure 2 */}
          {tradeOffs.length > 0 ? (
            <section id="decisions" className="scroll-mt-24 space-y-6">
              <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
                Key Decisions
              </h2>

              {narrative?.decisionsIntro ? (
                <p className="text-showcase-ink-secondary max-w-[68ch] text-base leading-[1.78] sm:text-[17px]">
                  {narrative.decisionsIntro}
                </p>
              ) : null}

              <div className="divide-showcase-border max-w-[68ch] divide-y">
                {tradeOffs.map((item) => (
                  <div
                    key={item.title}
                    className="space-y-2 py-5 first:pt-1 last:pb-1"
                  >
                    <h3 className="text-showcase-ink text-lg font-semibold tracking-[-0.015em]">
                      {item.title}
                    </h3>
                    <p className="text-showcase-ink-secondary text-base leading-[1.72]">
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
                <figure className="pt-2">
                  <button
                    type="button"
                    onClick={() => openInspectorAt(2)}
                    aria-label={`Inspect ${narrative.decisionsFigure.title} fullscreen`}
                    className="group showcase-print-mat block w-full cursor-pointer rounded-xl text-left"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px]">
                      <Image
                        src={narrative.decisionsFigure.image}
                        alt={narrative.decisionsFigure.title}
                        fill
                        sizes="(max-width: 1024px) 94vw, 720px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                      />
                    </div>
                  </button>
                  <figcaption className="text-showcase-ink-muted mt-3 text-xs leading-relaxed sm:text-[13px]">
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
          <section id="results" className="scroll-mt-24 space-y-5">
            <h2 className="text-showcase-ink text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              The Results
            </h2>

            {narrative?.resultsIntro ? (
              <p className="text-showcase-ink-secondary max-w-[68ch] text-base leading-[1.78] sm:text-[17px]">
                {narrative.resultsIntro}
              </p>
            ) : null}

            <ul className="text-showcase-ink-secondary max-w-[68ch] list-disc space-y-3 pl-5 text-base leading-[1.75] sm:text-[16.5px]">
              {resultBullets.map((item) => (
                <li key={item} className="pl-1">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* RIGHT COLUMN (Page Mode): Sticky Summary Card + TOC + Other Case Studies */}
        {isPage ? (
          <aside className="space-y-8 lg:sticky lg:top-20 lg:col-span-4">
            {/* Summary Card (Matches Reference Right Column) */}
            <div className="border-showcase-border bg-showcase-surface space-y-5 rounded-2xl border p-6">
              <div className="space-y-2">
                <h2 className="text-showcase-ink text-sm font-semibold">
                  Summary
                </h2>
                <p className="text-showcase-ink-secondary text-sm leading-relaxed">
                  {narrative?.sidebarSummary ?? project.caseStudy.summary}
                </p>
              </div>

              <dl className="border-showcase-border grid grid-cols-2 gap-3 border-t pt-4 text-xs">
                <div>
                  <dt className="text-showcase-ink-muted">Role</dt>
                  <dd className="text-showcase-ink mt-0.5 font-medium">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-showcase-ink-muted">Year</dt>
                  <dd className="text-showcase-ink mt-0.5 font-medium">
                    {project.year}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-showcase-surface-muted text-showcase-ink-secondary rounded-md px-2 py-0.5 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="border-showcase-border flex flex-wrap items-center justify-between gap-2 border-t pt-4">
                <ProjectMetricsBar slug={project.slug} />
                <div className="flex items-center gap-3 text-xs font-medium">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-showcase-accent hover:text-showcase-ink transition-colors"
                    >
                      Live ↗
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-showcase-ink-secondary hover:text-showcase-ink transition-colors"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </div>

              <Link
                href={`/projects/${project.slug}`}
                className="text-showcase-ink-secondary hover:text-showcase-ink inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Back to interactive gallery</span>
              </Link>
            </div>

            {/* Quiet On This Page Navigation */}
            <nav aria-label="On this page" className="px-1">
              <p className="text-showcase-ink-muted text-xs font-semibold">
                On this page
              </p>
              <ul className="border-showcase-border mt-3 space-y-1.5 border-l pl-3.5">
                {TOC_ITEMS.map((item) => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={cn(
                          "block py-0.5 text-sm transition-colors",
                          isActive
                            ? "text-showcase-accent font-medium"
                            : "text-showcase-ink-muted hover:text-showcase-ink"
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Other Case Studies (Reference Right Rail Pattern) */}
            {otherProjects.length > 0 ? (
              <div className="space-y-4">
                <div>
                  <h2 className="text-showcase-ink text-sm font-semibold">
                    Other Case Studies
                  </h2>
                  <p className="text-showcase-ink-muted mt-0.5 text-xs">
                    Explore architecture &amp; outcomes across more builds.
                  </p>
                </div>

                <div className="space-y-4">
                  {otherProjects.slice(0, 3).map((other) => (
                    <div
                      key={other.slug}
                      className="border-showcase-border bg-showcase-surface overflow-hidden rounded-2xl border p-4"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                        <Image
                          src={other.posterImage}
                          alt={other.shortName}
                          fill
                          sizes="320px"
                          className="object-cover object-top"
                        />
                      </div>
                      <h3 className="text-showcase-ink mt-3.5 text-sm leading-snug font-semibold">
                        {other.name}
                      </h3>
                      <p className="text-showcase-ink-muted mt-1 line-clamp-2 text-xs leading-relaxed">
                        {other.tagline}
                      </p>
                      <Link
                        href={`/projects/${other.slug}/case-study`}
                        className="bg-showcase-ink text-showcase-bg mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold transition-opacity hover:opacity-85"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        ) : null}
      </div>

      {/* ── END CONVERSION CTA BANNER (Matches Nectar Bottom CTA) ──────────── */}
      {isPage ? (
        <section className="showcase-cta-banner border-showcase-border rounded-3xl border px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="text-showcase-accent text-xs font-semibold">
            Available for Lead Frontend &amp; Full-Stack Roles
          </p>
          <h2 className="text-showcase-ink mx-auto mt-3 max-w-2xl text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Have a product or system to{" "}
            <em className="font-display text-showcase-accent text-[1.12em] font-normal italic">
              architect &amp; ship?
            </em>
          </h2>
          <p className="text-showcase-ink-secondary mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
            Let&apos;s talk architecture, performance, and motion craft — I
            reply personally within one business day.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="bg-showcase-accent text-editorial-accent-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/projects/${project.slug}`}
              className="border-showcase-border bg-showcase-surface text-showcase-ink hover:border-showcase-accent inline-flex items-center gap-1.5 rounded-full border px-5 py-3 text-sm font-medium transition-colors"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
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
