"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Cpu,
  Expand,
  ExternalLink,
  Layers,
  Sparkles,
  Table2,
} from "lucide-react";
import {
  FullscreenImageInspector,
  type InspectorSlide,
} from "@/features/safari/components/fullscreen-image-inspector";
import { ProjectMetricsBar } from "@/features/safari/components/project-metrics-bar";
import { cn } from "@/lib/utils";
import type { ArchitectureNode, PortfolioProject } from "@/types";

export interface CaseStudyReaderProps {
  project: PortfolioProject;
  mode: "window" | "page";
}

interface TocItem {
  id: string;
  num: string;
  label: string;
}

const TOC_ITEMS: readonly TocItem[] = [
  { id: "overview", num: "01", label: "Executive Summary" },
  { id: "challenge", num: "02", label: "Challenge & Solution" },
  { id: "specs", num: "03", label: "Stack & Architecture Table" },
  { id: "flowchart", num: "04", label: "System Flowchart" },
  { id: "tradeoffs", num: "05", label: "Engineering Trade-Offs" },
  { id: "impact", num: "06", label: "Verified Impact" },
  { id: "figures", num: "07", label: "Annotated Figures" },
];

function nodeCoordinates(node: ArchitectureNode): { x: number; y: number } {
  const xMap: Record<0 | 1 | 2, number> = { 0: 28, 1: 266, 2: 504 };
  const yMap: Record<0 | 1, number> = { 0: 28, 1: 138 };
  return { x: xMap[node.column], y: yMap[node.row] };
}

/**
 * Classic Editorial Technical Case Study Blog / Paper (Sketch 3).
 * Shared cleanly between the dedicated `/projects/[slug]/case-study` route
 * (full-width header + 2-column article & sticky technical sidebar) and the
 * macOS `CaseStudyWindow` (`mode="window"`).
 */
export function CaseStudyReader({ project, mode }: CaseStudyReaderProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>("overview");
  const [inspectorState, setInspectorState] = useState<{
    open: boolean;
    initialIndex: number;
    key: number;
  }>({ open: false, initialIndex: 0, key: 0 });

  const figureSlides = useMemo<readonly InspectorSlide[]>(() => {
    const gallery = project.caseStudy.gallerySlides ?? [];
    if (gallery.length > 0) {
      return gallery.map((s) => ({
        id: s.id,
        image: s.image,
        title: s.title,
        tag: s.tag,
        caption: s.caption,
      }));
    }
    return project.caseStudy.showcaseCards.map((c, idx) => ({
      id: `${project.slug}-fig-${idx}`,
      image: c.image,
      title: c.title,
      tag: `Figure ${String(idx + 1).padStart(2, "0")}`,
      caption: c.caption,
    }));
  }, [project]);

  // Scroll-spy for Sticky Technical Sidebar TOC in page mode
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
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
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

  const openFigure = (idx: number) => {
    setInspectorState((prev) => ({
      open: true,
      initialIndex: idx,
      key: prev.key + 1,
    }));
  };

  const articleBody = (
    <div className="space-y-10 pb-12">
      {/* ── TOP FULL-WIDTH EDITORIAL HEADER BANNER (Sketch 3 Red Top Box) ──── */}
      <header className="border-showcase-border bg-showcase-surface rounded-2xl border p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border-showcase-border bg-showcase-accent-soft text-showcase-accent rounded-full border px-3 py-1 font-mono text-[11px] font-semibold">
              {project.year} · Technical Case Study
            </span>
            <span className="text-showcase-ink-secondary text-xs font-medium">
              {project.role}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ProjectMetricsBar slug={project.slug} />

            {mode === "window" ? (
              <Link
                href={`/projects/${project.slug}`}
                className="bg-showcase-accent text-editorial-accent-foreground inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-opacity hover:opacity-90"
              >
                <span>Open Interactive Showcase</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>

        <h1 className="text-showcase-ink mt-5 text-2xl font-bold tracking-[-0.03em] text-balance sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
          {project.name}
        </h1>

        <p className="text-showcase-ink-secondary mt-3 max-w-3xl text-sm leading-relaxed sm:text-base">
          {project.caseStudy.summary}
        </p>

        {/* Key Telemetry Row Inside Header Banner */}
        <div className="border-showcase-border mt-6 grid gap-3 border-t pt-6 sm:grid-cols-3">
          {project.caseStudy.metrics.map((metric) => (
            <div
              key={metric.label}
              className="border-showcase-border bg-showcase-surface-muted/70 rounded-xl border px-4 py-3"
            >
              <p className="text-showcase-ink-muted font-mono text-[10.5px] font-medium tracking-wider uppercase">
                {metric.label}
              </p>
              <p className="text-showcase-accent mt-1 font-mono text-xl font-bold tracking-tight tabular-nums sm:text-2xl">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </header>

      {/* ── 2-COLUMN READING BODY (Left Technical Article · Right Sticky Box) ── */}
      <div
        className={cn(
          "grid gap-8",
          isPage ? "lg:grid-cols-12 lg:items-start" : "grid-cols-1"
        )}
      >
        {/* LEFT COLUMN: Classic Structured Technical Blog */}
        <article
          className={cn("min-w-0 space-y-10", isPage ? "lg:col-span-8" : "")}
        >
          {/* 01 · Executive Overview & Highlighted Takeaway */}
          <section id="overview" className="scroll-mt-24 space-y-4">
            <div className="border-showcase-border border-b pb-2">
              <span className="text-showcase-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                01 · Executive Summary
              </span>
              <h2 className="text-showcase-ink mt-0.5 text-xl font-bold tracking-tight">
                Product Scope &amp; Core Thesis
              </h2>
            </div>

            <p className="text-showcase-ink-secondary text-sm leading-7 sm:text-[15px]">
              {project.tagline}. {project.caseStudy.summary}
            </p>

            {/* Highlighted Editorial Callout Box */}
            <blockquote className="border-showcase-accent bg-showcase-accent-soft/75 rounded-r-xl border-l-2 px-5 py-4">
              <div className="text-showcase-accent flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-wider uppercase">
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>Key Architectural Takeaway</span>
              </div>
              <p className="text-showcase-ink mt-1.5 text-sm leading-relaxed font-medium">
                {project.caseStudy.highlights[0]}
              </p>
            </blockquote>
          </section>

          {/* 02 · Engineering Problem & System Solution */}
          <section id="challenge" className="scroll-mt-24 space-y-4">
            <div className="border-showcase-border border-b pb-2">
              <span className="text-showcase-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                02 · Problem &amp; System Design
              </span>
              <h2 className="text-showcase-ink mt-0.5 text-xl font-bold tracking-tight">
                Constraints Solved &amp; Technical Approach
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border-showcase-border bg-showcase-surface rounded-xl border p-5">
                <h3 className="text-showcase-ink text-sm font-semibold">
                  The Engineering Friction
                </h3>
                <p className="text-showcase-ink-secondary mt-2 text-sm leading-relaxed">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="border-showcase-border bg-showcase-surface rounded-xl border p-5">
                <h3 className="text-showcase-ink text-sm font-semibold">
                  The System Solution
                </h3>
                <p className="text-showcase-ink-secondary mt-2 text-sm leading-relaxed">
                  {project.caseStudy.solution}
                </p>
              </div>
            </div>
          </section>

          {/* 03 · Structured Stack & Layer Comparison Table */}
          {specTable.length > 0 ? (
            <section id="specs" className="scroll-mt-24 space-y-4">
              <div className="border-showcase-border border-b pb-2">
                <span className="text-showcase-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                  03 · Technical Matrix
                </span>
                <div className="mt-0.5 flex items-center gap-2">
                  <Table2
                    className="text-showcase-accent size-4"
                    aria-hidden="true"
                  />
                  <h2 className="text-showcase-ink text-xl font-bold tracking-tight">
                    Architecture Layers &amp; Responsibilities
                  </h2>
                </div>
              </div>

              <div className="border-showcase-border bg-showcase-surface overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-showcase-border bg-showcase-surface-muted border-b">
                      <th className="text-showcase-ink px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Layer
                      </th>
                      <th className="text-showcase-ink px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Technology
                      </th>
                      <th className="text-showcase-ink px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Engineering Responsibility
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-showcase-border divide-y">
                    {specTable.map((row) => (
                      <tr
                        key={row.layer}
                        className="hover:bg-showcase-surface-muted/45 transition-colors"
                      >
                        <td className="text-showcase-ink px-4 py-3.5 align-top font-semibold whitespace-nowrap">
                          {row.layer}
                        </td>
                        <td className="text-showcase-accent px-4 py-3.5 align-top font-mono text-xs leading-relaxed">
                          {row.technology}
                        </td>
                        <td className="text-showcase-ink-secondary px-4 py-3.5 align-top text-xs leading-relaxed sm:text-[13px]">
                          {row.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {/* 04 · System Architecture Flowchart (SVG + Directional Arrows) */}
          <section id="flowchart" className="scroll-mt-24 space-y-4">
            <div className="border-showcase-border border-b pb-2">
              <span className="text-showcase-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                04 · System Flowchart
              </span>
              <div className="mt-0.5 flex items-center gap-2">
                <Layers
                  className="text-showcase-accent size-4"
                  aria-hidden="true"
                />
                <h2 className="text-showcase-ink text-xl font-bold tracking-tight">
                  Data Flow &amp; Service Boundaries
                </h2>
              </div>
            </div>

            <div className="border-showcase-border bg-showcase-surface w-full overflow-x-auto rounded-xl border p-4 sm:p-5">
              <svg
                viewBox="0 0 712 224"
                className="h-auto w-full min-w-[540px]"
                role="img"
                aria-label={`${project.shortName} system architecture flowchart`}
              >
                <defs>
                  <marker
                    id={`arrow-${project.slug}`}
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
                  const x1 = start.x + 178;
                  const y1 = start.y + 32;
                  const x2 = end.x - 4;
                  const y2 = end.y + 32;
                  const midX = (x1 + x2) / 2;
                  const d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;

                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <path
                        d={d}
                        fill="none"
                        stroke="var(--showcase-accent)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        markerEnd={`url(#arrow-${project.slug})`}
                      />
                      {edge.label ? (
                        <text
                          x={midX}
                          y={(y1 + y2) / 2 - 7}
                          textAnchor="middle"
                          fill="var(--showcase-ink-muted)"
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
                        width="178"
                        height="64"
                        rx="10"
                        fill="var(--showcase-surface-muted)"
                        stroke="var(--showcase-border)"
                        strokeWidth="1.2"
                      />
                      <text
                        x="14"
                        y="26"
                        fill="var(--showcase-ink)"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="var(--font-sans)"
                      >
                        {node.label}
                      </text>
                      <text
                        x="14"
                        y="46"
                        fill="var(--showcase-ink-secondary)"
                        fontSize="10.2"
                        fontFamily="var(--font-mono)"
                      >
                        {node.sublabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          {/* 05 · Engineering Trade-Offs */}
          {tradeOffs.length > 0 ? (
            <section id="tradeoffs" className="scroll-mt-24 space-y-4">
              <div className="border-showcase-border border-b pb-2">
                <span className="text-showcase-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                  05 · Decisions &amp; Trade-Offs
                </span>
                <div className="mt-0.5 flex items-center gap-2">
                  <Cpu
                    className="text-showcase-accent size-4"
                    aria-hidden="true"
                  />
                  <h2 className="text-showcase-ink text-xl font-bold tracking-tight">
                    Why We Built It This Way
                  </h2>
                </div>
              </div>

              <div className="space-y-3">
                {tradeOffs.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border-showcase-border bg-showcase-surface rounded-xl border p-5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-showcase-accent font-mono text-xs font-semibold">
                        0{idx + 1}.
                      </span>
                      <h3 className="text-showcase-ink text-sm font-semibold">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-showcase-ink-secondary mt-2 text-sm leading-relaxed">
                      {item.decision}
                    </p>
                    <p className="border-showcase-border text-showcase-ink mt-3 border-t pt-2.5 font-mono text-xs leading-relaxed">
                      <span className="text-showcase-accent font-semibold">
                        Outcome →
                      </span>{" "}
                      {item.impact}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* 06 · Verified Impact & Google XYZ Outcomes */}
          <section id="impact" className="scroll-mt-24 space-y-4">
            <div className="border-showcase-border border-b pb-2">
              <span className="text-showcase-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                06 · Verified Impact
              </span>
              <h2 className="text-showcase-ink mt-0.5 text-xl font-bold tracking-tight">
                Key Deliverables &amp; Outcomes
              </h2>
            </div>

            <ul className="space-y-2.5">
              {project.caseStudy.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="border-showcase-border bg-showcase-surface text-showcase-ink flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-relaxed"
                >
                  <Check
                    className="text-terminal-green mt-1 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 07 · Annotated UI Figures (Click to Zoom in Fullscreen Inspector) */}
          <section id="figures" className="scroll-mt-24 space-y-4">
            <div className="border-showcase-border border-b pb-2">
              <span className="text-showcase-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                07 · Visual Appendix
              </span>
              <h2 className="text-showcase-ink mt-0.5 text-xl font-bold tracking-tight">
                Annotated Interface Figures
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {figureSlides.map((fig, idx) => (
                <figure
                  key={fig.id}
                  className="border-showcase-border bg-showcase-surface overflow-hidden rounded-xl border"
                >
                  <button
                    type="button"
                    onClick={() => openFigure(idx)}
                    aria-label={`Zoom ${fig.title}`}
                    className="group border-showcase-border relative block aspect-[16/10] w-full overflow-hidden border-b"
                  >
                    <Image
                      src={fig.image}
                      alt={fig.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="border-showcase-border bg-showcase-surface/90 text-showcase-ink absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Expand className="size-3" aria-hidden="true" />
                      <span>Zoom</span>
                    </span>
                  </button>
                  <figcaption className="p-3.5">
                    <span className="text-showcase-accent font-mono text-[10px] font-semibold tracking-wider uppercase">
                      Fig {String(idx + 1).padStart(2, "0")} · {fig.tag}
                    </span>
                    <p className="text-showcase-ink mt-0.5 text-xs font-semibold">
                      {fig.title}
                    </p>
                    <p className="text-showcase-ink-secondary mt-1 text-xs leading-relaxed">
                      {fig.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </article>

        {/* RIGHT COLUMN (Page Mode): Sticky Technical Sidebar (Sketch 3 Right Box) */}
        {isPage ? (
          <aside className="space-y-4 lg:sticky lg:top-20 lg:col-span-4">
            {/* Back to Interactive Project Stage Card */}
            <Link
              href={`/projects/${project.slug}`}
              className="group border-showcase-border bg-showcase-surface hover:border-showcase-accent block overflow-hidden rounded-2xl border transition-colors"
            >
              <div className="border-showcase-border relative aspect-[16/10] w-full overflow-hidden border-b">
                <Image
                  src={project.posterImage}
                  alt={project.shortName}
                  fill
                  sizes="340px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div>
                  <span className="text-showcase-accent block font-mono text-[10px] font-semibold tracking-wider uppercase">
                    Visual Canvas
                  </span>
                  <span className="text-showcase-ink text-xs font-semibold">
                    Back to Interactive Stage
                  </span>
                </div>
                <ArrowLeft
                  className="text-showcase-accent size-4 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>

            {/* Table of Contents */}
            <nav
              aria-label="Case study table of contents"
              className="border-showcase-border bg-showcase-surface rounded-2xl border p-5"
            >
              <p className="text-showcase-ink-muted font-mono text-[10.5px] font-semibold tracking-wider uppercase">
                On This Page
              </p>
              <ul className="mt-3 space-y-1.5">
                {TOC_ITEMS.map((item) => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs transition-colors",
                          isActive
                            ? "bg-showcase-accent-soft text-showcase-accent font-semibold"
                            : "text-showcase-ink-secondary hover:text-showcase-ink"
                        )}
                      >
                        <span className="font-mono text-[10.5px] opacity-75">
                          {item.num}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Quick Project Specs & Links */}
            <div className="border-showcase-border bg-showcase-surface space-y-4 rounded-2xl border p-5">
              <p className="text-showcase-ink-muted font-mono text-[10.5px] font-semibold tracking-wider uppercase">
                Stack &amp; Links
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border-showcase-border bg-showcase-surface-muted text-showcase-ink-secondary rounded-md border px-2 py-0.5 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="border-showcase-border flex flex-wrap gap-2 border-t pt-3.5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-showcase-accent text-editorial-accent-foreground inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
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
                    className="border-showcase-border bg-showcase-surface-muted text-showcase-ink hover:border-showcase-accent inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );

  return (
    <>
      {mode === "window" ? (
        <div className="bg-showcase-bg text-showcase-ink relative h-full overflow-y-auto px-5 py-5 sm:px-7">
          {articleBody}
        </div>
      ) : (
        <div className="relative">{articleBody}</div>
      )}

      <FullscreenImageInspector
        key={inspectorState.key}
        isOpen={inspectorState.open}
        projectName={project.shortName}
        slides={figureSlides}
        initialIndex={inspectorState.initialIndex}
        onClose={() => setInspectorState((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}
