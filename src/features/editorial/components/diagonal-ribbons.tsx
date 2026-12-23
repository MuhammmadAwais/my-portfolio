"use client";

import * as React from "react";

const RIBBON_ITEMS_PETROL = [
  "CLIENT REVIEWS",
  "EDITORIAL CRAFT",
  "FRONTEND SYSTEMS",
  "FULL-STACK DELIVERY",
  "GLOBAL REMOTE",
] as const;

const RIBBON_ITEMS_SLATE = [
  "TESTIMONIALS",
  "PRODUCT DESIGN",
  "ARCHITECTURE",
  "SHIPPED WITH CARE",
  "VERIFIED WORK",
] as const;

function TickerTrack({
  items,
  separatorClass,
}: {
  items: readonly string[];
  separatorClass: string;
}) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="flex w-max shrink-0 items-center">
      {repeated.map((label, idx) => (
        <span
          key={`${label}-${idx}`}
          className="inline-flex shrink-0 items-center gap-5 px-5 font-mono text-[10.5px] font-semibold tracking-[0.24em] uppercase sm:text-[11px]"
        >
          <span>{label}</span>
          <span aria-hidden="true" className={`text-[9px] ${separatorClass}`}>
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Full-bleed crossed diagonal ribbons:
 * 1. Smoked dark-slate ribbon (`z-[8]`) weaving behind the elevated left flap
 *    and behind the vertical scrolling review columns.
 * 2. Matte petrol-blue ribbon (`z-[26]`) sealing the diagonal bottom boundary
 *    of the section — an attached `absolute top-full` `#010103` plane fills
 *    everything beneath the ribbon so it transitions seamlessly into Work Experience.
 */
export function DiagonalRibbons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Back Ribbon — Smoked Dark Slate passing behind flap (z-20) & cards (z-16) */}
      <div className="editorial-ribbon-slate absolute top-[46%] -left-[12%] z-[8] flex w-[124%] -rotate-[9deg] overflow-hidden py-2.5 lg:top-[44%] lg:-rotate-[10deg] lg:py-3">
        <div className="animate-editorial-ribbon-reverse text-editorial-accent-foreground/85 dark:text-editorial-text-600 flex w-max">
          <TickerTrack
            items={RIBBON_ITEMS_SLATE}
            separatorClass="text-editorial-accent-foreground/45 dark:text-editorial-text-500"
          />
          <TickerTrack
            items={RIBBON_ITEMS_SLATE}
            separatorClass="text-editorial-accent-foreground/45 dark:text-editorial-text-500"
          />
        </div>
      </div>

      {/* Bottom Boundary Ribbon — Petrol-Blue angled edge + flush editorial floor below */}
      <div className="absolute bottom-[9%] -left-[12%] z-[26] w-[124%] rotate-[3.6deg] lg:bottom-[11%] lg:rotate-[3.8deg]">
        <div className="editorial-ribbon-petrol flex w-full overflow-hidden py-2.5 lg:py-3">
          <div className="animate-editorial-ribbon text-editorial-accent-foreground flex w-max">
            <TickerTrack
              items={RIBBON_ITEMS_PETROL}
              separatorClass="text-editorial-accent-foreground/70"
            />
            <TickerTrack
              items={RIBBON_ITEMS_PETROL}
              separatorClass="text-editorial-accent-foreground/70"
            />
          </div>
        </div>

        {/* Flush angled #010103 floor directly beneath the ribbon */}
        <div className="bg-editorial-bg absolute top-full left-0 h-80 w-full" />
      </div>
    </div>
  );
}
