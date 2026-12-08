"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, ExternalLink, FolderOpen } from "lucide-react";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import type { PortfolioProject } from "@/types";

export interface FinderPreviewPaneProps {
  project: PortfolioProject | null;
  onBrowseFiles?: () => void;
  onOpenCaseStudy: (project: PortfolioProject) => void;
}

/**
 * macOS Finder right-hand Inspector pane showing silent project UI micro-loop
 * (with static poster fallback), stack tags, metrics, TL;DR summary, and CTAs.
 */
export function FinderPreviewPane({
  project,
  onBrowseFiles,
  onOpenCaseStudy,
}: FinderPreviewPaneProps) {
  if (!project) {
    return (
      <aside
        aria-label="Project preview inspector"
        className="border-divider bg-surface-muted/55 hidden w-64 shrink-0 items-center justify-center border-l p-5 text-center md:flex lg:w-72"
      >
        <p className="text-text-muted text-xs">
          Select a project to preview its live UI loop and case study metrics.
        </p>
      </aside>
    );
  }

  const loopUrl = getOptimizedVideoUrl(project.microLoopUrl);
  const posterUrl = getVideoPosterUrl(
    project.microLoopUrl,
    project.posterImage
  );

  return (
    <aside
      aria-label={`${project.shortName} preview inspector`}
      className="border-divider bg-surface-muted/55 hidden w-64 shrink-0 flex-col gap-3.5 overflow-y-auto border-l p-4 md:flex lg:w-72"
    >
      {/* Live Micro-Loop / Poster Preview */}
      <div className="border-divider bg-surface relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border shadow-xs">
        {loopUrl ? (
          <video
            key={loopUrl}
            src={loopUrl}
            poster={posterUrl}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <Image
              src={posterUrl}
              alt={project.name}
              fill
              sizes="288px"
              className="object-cover"
            />
            <span className="border-glass-border bg-window/80 text-text-primary absolute bottom-2 left-2 rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-medium backdrop-blur-md">
              Preview · Ready for Loop
            </span>
          </>
        )}
      </div>

      {/* Title & Role */}
      <div>
        <p className="text-text-muted font-mono text-[10.5px]">
          {project.role} · {project.year}
        </p>
        <h3 className="text-text-primary mt-0.5 text-sm leading-snug font-semibold">
          {project.shortName}
        </h3>
        <p className="text-text-secondary mt-1.5 text-xs leading-relaxed">
          {project.caseStudy.summary}
        </p>
      </div>

      {/* Metrics Strip */}
      {project.caseStudy.metrics.length > 0 ? (
        <div className="grid grid-cols-2 gap-2">
          {project.caseStudy.metrics.slice(0, 2).map((metric) => (
            <div
              key={metric.label}
              className="border-divider bg-surface/75 rounded-lg border px-2.5 py-1.5"
            >
              <p className="text-text-muted truncate text-[10px]">
                {metric.label}
              </p>
              <p className="text-os-accent font-mono text-xs font-semibold tabular-nums">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      {/* Stack Pills */}
      <div className="flex flex-wrap gap-1">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border-divider bg-surface text-text-secondary rounded-md border px-2 py-0.5 text-[10px] font-medium"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Inspector CTAs */}
      <div className="mt-auto space-y-2 pt-2">
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2"
        >
          <span>Open Full Case Study</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex flex-1 items-center justify-center gap-1 rounded-lg border py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-2"
          >
            <span>Live Demo</span>
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>

          {onBrowseFiles ? (
            <button
              type="button"
              onClick={onBrowseFiles}
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex flex-1 items-center justify-center gap-1 rounded-lg border py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-2"
            >
              <FolderOpen className="size-3" aria-hidden="true" />
              <span>Files</span>
            </button>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
