"use client";

import * as React from "react";

const RIBBON_ITEMS_BLUE = [
  "CLIENT REVIEWS",
  "5.0 RATING",
  "PRODUCTION CRAFT",
  "SENIOR FRONTEND",
  "SHIPPED WORLDWIDE",
  "INTERACTIVE 3D",
] as const;

const RIBBON_ITEMS_GLASS = [
  "TRUSTED BY FOUNDERS",
  "DESIGN SYSTEMS",
  "NEXT.JS ARCHITECTURE",
  "PIXEL FAITHFUL",
  "HIGH VELOCITY",
  "AWWWARDS STANDARD",
] as const;

function TickerTrack({
  items,
  accentDiamondClass,
}: {
  items: readonly string[];
  accentDiamondClass: string;
}) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="flex w-max shrink-0 items-center">
      {repeated.map((label, idx) => (
        <span
          key={`${label}-${idx}`}
          className="inline-flex shrink-0 items-center gap-5 px-5 font-mono text-[11px] font-bold tracking-[0.22em] uppercase sm:text-xs"
        >
          <span>{label}</span>
          <span
            aria-hidden="true"
            className={`text-[10px] ${accentDiamondClass}`}
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Two crossed animated diagonal ticker ribbons inspired by Awwwards spatial
 * editorial layouts, re-themed to macOS System Blue + Frosted Ice-Silver Glass.
 */
export function DiagonalRibbons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Back Ribbon — Frosted Ice-Silver Glass sweeping reverse diagonal */}
      <div className="editorial-ribbon-glass absolute top-[34%] -left-[12%] z-[15] flex w-[124%] -rotate-[9deg] overflow-hidden py-2.5 backdrop-blur-md lg:top-[30%] lg:-rotate-[10deg] lg:py-3">
        <div className="animate-editorial-ribbon-reverse text-editorial-text-800 flex w-max">
          <TickerTrack
            items={RIBBON_ITEMS_GLASS}
            accentDiamondClass="text-os-accent"
          />
          <TickerTrack
            items={RIBBON_ITEMS_GLASS}
            accentDiamondClass="text-os-accent"
          />
        </div>
      </div>

      {/* Front Ribbon — Glowing macOS System Blue sweeping forward diagonal */}
      <div className="editorial-ribbon-blue absolute bottom-[12%] -left-[12%] z-[24] flex w-[124%] rotate-[5deg] overflow-hidden py-2.5 lg:bottom-[14%] lg:rotate-[6.5deg] lg:py-3">
        <div className="animate-editorial-ribbon text-os-accent-foreground flex w-max">
          <TickerTrack
            items={RIBBON_ITEMS_BLUE}
            accentDiamondClass="text-editorial-text/80"
          />
          <TickerTrack
            items={RIBBON_ITEMS_BLUE}
            accentDiamondClass="text-editorial-text/80"
          />
        </div>
      </div>
    </div>
  );
}
