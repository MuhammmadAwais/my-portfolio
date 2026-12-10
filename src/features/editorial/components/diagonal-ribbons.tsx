"use client";

import * as React from "react";

const RIBBON_ITEMS_PETROL = [
  "CLIENT REVIEWS",
  "EDITORIAL CRAFT",
  "FRONTEND SYSTEMS",
  "FULL-STACK DELIVERY",
  "GLOBAL REMOTE",
] as const;

const RIBBON_ITEMS_MARBLE = [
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
 * Two crossed matte textured diagonal ribbons using local stone/marble and
 * architectural petrol textures — natural cast shadows, zero neon glows.
 */
export function DiagonalRibbons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Back Ribbon — Warm Matte Stone/Marble passing behind the elevated left flap */}
      <div className="editorial-ribbon-marble absolute top-[62%] -left-[12%] z-[14] flex w-[124%] -rotate-[9deg] overflow-hidden py-2.5 lg:top-[58%] lg:-rotate-[11deg] lg:py-3">
        <div className="animate-editorial-ribbon-reverse text-editorial-ink flex w-max">
          <TickerTrack
            items={RIBBON_ITEMS_MARBLE}
            separatorClass="text-editorial-ink-muted"
          />
          <TickerTrack
            items={RIBBON_ITEMS_MARBLE}
            separatorClass="text-editorial-ink-muted"
          />
        </div>
      </div>

      {/* Front Ribbon — Matte Architectural Petrol crossing over the lower fold seam */}
      <div className="editorial-ribbon-petrol absolute bottom-[11%] -left-[12%] z-[24] flex w-[124%] rotate-[5deg] overflow-hidden py-2.5 lg:bottom-[15%] lg:rotate-[5.5deg] lg:py-3">
        <div className="animate-editorial-ribbon text-editorial-text flex w-max">
          <TickerTrack
            items={RIBBON_ITEMS_PETROL}
            separatorClass="text-editorial-text-700/70"
          />
          <TickerTrack
            items={RIBBON_ITEMS_PETROL}
            separatorClass="text-editorial-text-700/70"
          />
        </div>
      </div>
    </div>
  );
}
