"use client";

import * as React from "react";
import { useState } from "react";
import { EditorialRichText } from "@/features/safari/components/editorial-rich-text";
import { cn } from "@/lib/utils";
import type { CaseStudySpecRow } from "@/types";

export interface ArchitectureSpecTableProps {
  rows: readonly CaseStudySpecRow[];
}

const TIER_CLASSES = [
  "spec-tier-1",
  "spec-tier-2",
  "spec-tier-3",
  "spec-tier-4",
] as const;

/**
 * Luxury Textured Focus-Lens Architecture Specification Table:
 * - Dark basalt (`download.webp`) / Light marble (`marble-texture-3-1.jpg`) textured header band
 * - 4 curated architectural tier tones (Matte Petrol, Slate Steel, Brushed Bronze, Mineral Sage)
 *   rendered as refined 2px left spines & subtle index tints
 * - Micro-textured active row hover wash (`custom-graphics-grey.png`) + gentle sibling focus dimming
 * - Semantic ARIA grid table for zero Safari `<tr>` positioning quirks & clean mobile stacking
 */
export function ArchitectureSpecTable({ rows }: ArchitectureSpecTableProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (rows.length === 0) return null;

  return (
    <div
      role="table"
      aria-label="Architecture layers and engineering scope"
      onPointerLeave={() => setHoveredIdx(null)}
      className="border-showcase-border w-full overflow-hidden border-y"
    >
      {/* Textured Architectural Header Band */}
      <div
        role="rowgroup"
        className="spec-table-header border-showcase-border hidden border-b md:block"
      >
        <div
          role="row"
          className="grid grid-cols-[26%_29%_45%] items-center px-5 py-3.5"
        >
          <div
            role="columnheader"
            className="text-showcase-ink-muted pr-4 font-mono text-[10.5px] font-medium tracking-[0.2em] uppercase"
          >
            Layer
          </div>
          <div
            role="columnheader"
            className="text-showcase-ink-muted px-4 font-mono text-[10.5px] font-medium tracking-[0.2em] uppercase"
          >
            Technologies
          </div>
          <div
            role="columnheader"
            className="text-showcase-ink-muted pl-4 font-mono text-[10.5px] font-medium tracking-[0.2em] uppercase"
          >
            Engineering Scope
          </div>
        </div>
      </div>

      {/* Focus-Lens Specification Rows */}
      <div role="rowgroup" className="divide-showcase-border divide-y">
        {rows.map((row, idx) => {
          const tierClass = TIER_CLASSES[idx % TIER_CLASSES.length];
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

          const techItems = row.technology
            .split("·")
            .map((item) => item.trim())
            .filter(Boolean);

          return (
            <div
              key={row.layer}
              role="row"
              onPointerEnter={() => setHoveredIdx(idx)}
              className={cn(
                "relative grid grid-cols-1 gap-4 px-5 py-5 transition-opacity duration-300 md:grid-cols-[26%_29%_45%] md:gap-0 md:py-6",
                tierClass,
                isDimmed ? "md:opacity-45" : "opacity-100"
              )}
            >
              {/* Restrained 2px Left Architectural Tier Spine */}
              <span
                aria-hidden="true"
                className={cn(
                  "spec-tier-spine pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] transition-opacity duration-300",
                  isHovered ? "opacity-100" : "opacity-45"
                )}
              />

              {/* Micro-Textured Surface Wash Revealed Smoothly on Row Hover */}
              <span
                aria-hidden="true"
                className={cn(
                  "spec-row-texture pointer-events-none absolute inset-0 transition-opacity duration-300",
                  isHovered ? "opacity-100" : "opacity-0"
                )}
              />

              {/* Column 1: Tier Index + Crisp Layer Display Name */}
              <div
                role="cell"
                className="relative z-10 flex items-baseline gap-3 md:pr-4"
              >
                <span className="spec-tier-ink font-mono text-xs font-medium tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-showcase-ink text-[15.5px] font-semibold tracking-[-0.015em]">
                  {row.layer}
                </span>
              </div>

              {/* Column 2: Structured Stack Hierarchy */}
              <div role="cell" className="relative z-10 md:px-4">
                <ul className="space-y-1.5 font-mono text-xs leading-snug">
                  {techItems.map((tech, techIdx) => (
                    <li
                      key={tech}
                      className={cn(
                        "flex items-baseline gap-2",
                        techIdx === 0
                          ? "text-showcase-ink font-medium"
                          : "text-showcase-ink-muted"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "spec-tier-ink shrink-0 text-[10px]",
                          techIdx === 0 ? "opacity-90" : "opacity-45"
                        )}
                      >
                        —
                      </span>
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Alive Rich-Text Engineering Scope */}
              <div
                role="cell"
                className="text-showcase-ink-secondary relative z-10 text-sm leading-[1.74] md:pl-4"
              >
                <EditorialRichText text={row.purpose} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
