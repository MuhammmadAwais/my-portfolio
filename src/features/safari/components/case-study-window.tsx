"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_PROJECTS, getProjectBySlug } from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";

function CaseStudyLoadingState() {
  return (
    <div className="space-y-4 p-8">
      <div className="bg-surface-muted h-6 w-48 animate-pulse rounded-lg" />
      <div className="bg-surface-muted h-10 w-3/4 animate-pulse rounded-xl" />
      <div className="bg-surface-muted aspect-video w-full animate-pulse rounded-2xl" />
    </div>
  );
}

const DynamicCaseStudyReader = dynamic(
  () => import("./case-study-reader").then((m) => m.CaseStudyReader),
  {
    ssr: false,
    loading: () => <CaseStudyLoadingState />,
  }
);

/**
 * Lazy-loaded macOS Case Study window (`casestudy`) keeping GSAP and Lenis
 * strictly off the initial `/` desktop bundle until a user opens a Case Study.
 */
export function CaseStudyWindow() {
  const win = useWindowStore((s) => s.windows.casestudy);
  const slug = win.data?.kind === "project" ? win.data.slug : undefined;
  const project =
    (slug ? getProjectBySlug(slug) : undefined) ?? DEMO_PROJECTS[0];

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-3">
      <h2 className="text-text-secondary truncate text-[13px] font-semibold tracking-[-0.005em]">
        {project ? `${project.shortName} — Case Study` : win.title}
      </h2>

      {project ? (
        <div className="flex shrink-0 items-center gap-1.5" data-no-drag>
          <Link
            href={`/projects/${project.slug}/case-study`}
            className="border-divider bg-surface/70 text-text-secondary hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-ring hidden items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 sm:inline-flex"
          >
            <span>Full Article</span>
          </Link>
          <Link
            href={`/projects/${project.slug}`}
            className="border-divider bg-surface/70 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
          >
            <span>Interactive Showcase</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </div>
  );

  return (
    <WindowFrame
      id="casestudy"
      headerContent={headerContent}
      bodyClassName="bg-window-solid/85 overflow-hidden"
    >
      {win.isOpen && !win.isMinimized && project ? (
        <DynamicCaseStudyReader project={project} mode="window" />
      ) : null}
    </WindowFrame>
  );
}
