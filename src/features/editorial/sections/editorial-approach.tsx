"use client";

import * as React from "react";
import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import {
  EDITORIAL_APPROACH_PHASES,
  type EditorialApproachPhase,
} from "@/features/editorial/data/editorial-data";
import { DotMatrixReveal } from "@/features/editorial/components/dot-matrix-reveal";
import { EditorialHeading } from "@/features/editorial/components/editorial-heading";

const emptySubscribe = () => () => {};

function CrosshairIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
}

function PhasePill({ order }: { order: string }) {
  return (
    <span className="relative inline-flex overflow-hidden rounded-full p-[1px]">
      <span
        aria-hidden="true"
        className="editorial-phase-conic absolute inset-[-1000%] animate-[spin_2.6s_linear_infinite]"
      />
      <span className="bg-editorial-surface dark:bg-editorial-bg text-editorial-text dark:text-editorial-text-700 inline-flex h-full w-full items-center justify-center rounded-full px-6 py-2.5 font-mono text-sm font-medium tracking-[0.18em] uppercase backdrop-blur-3xl sm:text-base">
        {order}
      </span>
    </span>
  );
}

function ApproachCard({
  phase,
  isLight,
}: {
  phase: EditorialApproachPhase;
  isLight: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const active = hovered || pinned;

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setPinned((prev) => !prev)}
      aria-expanded={active}
      className="editorial-card-surface editorial-approach-paper border-editorial-elevated focus-visible:outline-ring group/canvas-card relative mx-auto flex h-[26rem] w-full max-w-sm cursor-pointer items-center justify-center rounded-3xl border p-4 text-center transition-colors focus-visible:outline-2 lg:h-[34rem]"
    >
      <CrosshairIcon className="text-editorial-text-500/45 dark:text-editorial-text-600/35 pointer-events-none absolute -top-3 -left-3 h-10 w-10" />
      <CrosshairIcon className="text-editorial-text-500/45 dark:text-editorial-text-600/35 pointer-events-none absolute -bottom-3 -left-3 h-10 w-10" />
      <CrosshairIcon className="text-editorial-text-500/45 dark:text-editorial-text-600/35 pointer-events-none absolute -top-3 -right-3 h-10 w-10" />
      <CrosshairIcon className="text-editorial-text-500/45 dark:text-editorial-text-600/35 pointer-events-none absolute -right-3 -bottom-3 h-10 w-10" />

      {/* Quiet Architectural Phase Index + Micro-Cue When Unhovered */}
      <span
        aria-hidden="true"
        className={`text-editorial-text-500 pointer-events-none absolute top-6 left-6 z-20 font-mono text-xs tracking-widest transition-opacity duration-200 ${
          active ? "opacity-0" : "opacity-80"
        }`}
      >
        0{phase.id}
      </span>
      <span
        aria-hidden="true"
        className={`text-editorial-text-500 pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 font-mono text-[11px] tracking-wider uppercase transition-opacity duration-200 ${
          active ? "opacity-0" : "opacity-70"
        }`}
      >
        Hover to explore
      </span>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden rounded-3xl"
          >
            <DotMatrixReveal
              animationSpeed={phase.animationSpeed}
              colors={isLight ? phase.lightColors : phase.colors}
              dotSize={phase.dotSize}
              containerClassName={phase.backdropClassName}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 px-6 sm:px-8">
        <div
          className={`absolute top-1/2 left-1/2 mx-auto flex min-w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition duration-200 ${
            active ? "-translate-y-8 opacity-0" : "opacity-100"
          }`}
        >
          <PhasePill order={phase.order} />
        </div>

        <h3
          className={`text-editorial-text dark:text-editorial-accent-foreground relative z-10 mt-4 text-center text-2xl font-semibold tracking-[-0.025em] transition duration-200 sm:text-3xl ${
            active ? "-translate-y-2 opacity-100" : "translate-y-1 opacity-0"
          }`}
        >
          {phase.title}
        </h3>

        <p
          className={`text-editorial-text-700 dark:text-editorial-accent-foreground/85 relative z-10 mt-4 text-center text-[15px] leading-[1.75] transition duration-200 ${
            active ? "-translate-y-2 opacity-100" : "translate-y-1 opacity-0"
          }`}
        >
          {phase.description}
        </p>
      </div>
    </button>
  );
}

/**
 * Interactive 3-Phase `"My approach"` section adapted from
 * `portfolio-main/Approach.tsx` into our Obsidian Dark + Daylight Studio palette.
 */
export function EditorialApproach() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  return (
    <section
      className="editorial-c-space editorial-defer-section my-20 w-full"
      id="approach"
    >
      <EditorialHeading align="center" lead="My" accent="approach" />

      <div className="my-14 flex w-full flex-col items-center justify-center gap-6 lg:flex-row">
        {EDITORIAL_APPROACH_PHASES.map((phase) => (
          <ApproachCard key={phase.id} phase={phase} isLight={isLight} />
        ))}
      </div>
    </section>
  );
}
