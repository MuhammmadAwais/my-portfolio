"use client";

import * as React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { EDITORIAL_CLIENT_REVIEWS } from "@/features/editorial/data/editorial-data";
import { DiagonalRibbons } from "@/features/editorial/components/diagonal-ribbons";
import { FogReviewPocket } from "@/features/editorial/components/fog-review-pocket";

/**
 * Awwwards-grade 3D Open-Envelope Client Reviews stage:
 * - Elevated Left Upper Flap casting real depth & specular bevel over the seam
 * - Two crossed animated diagonal ribbons (System Blue + Frosted Ice-Silver Glass)
 * - Recessed Right Open Foggy Pocket where 4 review cards rest in mist and
 *   spring-bounce to center with a magnetic Liquid-Glass bubble cursor on hover/tap.
 */
export function EditorialClients() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [pinnedId, setPinnedId] = useState<number | null>(null);

  const activeId = pinnedId ?? hoveredId;
  const activeReview =
    EDITORIAL_CLIENT_REVIEWS.find((r) => r.id === activeId) ?? null;

  const handleTogglePin = (id: number) => {
    setPinnedId((prev) => (prev === id ? null : id));
    setHoveredId(id);
  };

  const handleStep = (direction: -1 | 1) => {
    const currentIndex = EDITORIAL_CLIENT_REVIEWS.findIndex(
      (r) => r.id === activeId
    );
    const nextIndex =
      currentIndex === -1
        ? direction === 1
          ? 0
          : EDITORIAL_CLIENT_REVIEWS.length - 1
        : (currentIndex + direction + EDITORIAL_CLIENT_REVIEWS.length) %
          EDITORIAL_CLIENT_REVIEWS.length;
    const target = EDITORIAL_CLIENT_REVIEWS[nextIndex];
    if (target) {
      setPinnedId(target.id);
      setHoveredId(target.id);
    }
  };

  return (
    <section
      id="reviews"
      aria-label="Client Reviews and Testimonials"
      className="bg-editorial-bg border-editorial-elevated relative left-1/2 my-20 w-screen -translate-x-1/2 overflow-hidden border-y"
    >
      <div className="relative mx-auto min-h-[760px] w-full max-w-[1600px]">
        {/* Crossed Animated Diagonal Ribbons weaving across the fold seam */}
        <DiagonalRibbons />

        {/* Elevated Left Upper Flap (Overlapping 3D Plane on Desktop, Top Angled Fold on Mobile) */}
        <div className="editorial-envelope-shadow relative z-20 lg:pointer-events-none lg:absolute lg:inset-0">
          <div className="editorial-envelope-flap relative flex h-full w-full flex-col justify-between px-6 pt-16 pb-20 sm:px-10 lg:px-14 lg:py-20">
            <div className="pointer-events-auto max-w-md space-y-6 lg:max-w-[38%]">
              {/* Eyebrow Pill */}
              <div className="border-editorial-elevated bg-editorial-surface/90 text-editorial-text-700 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="bg-terminal-green absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                  <span className="bg-terminal-green relative inline-flex h-2 w-2 rounded-full" />
                </span>
                <span>Client Voices</span>
              </div>

              {/* Section Headline */}
              <h2 className="text-editorial-text font-sans text-3xl leading-[1.08] font-black tracking-tight sm:text-4xl lg:text-5xl">
                Trusted by <br />
                Founders &amp; <br />
                <span className="text-os-accent">Product Teams.</span>
              </h2>

              <p className="text-editorial-text-600 text-sm leading-relaxed sm:text-base">
                Real outcomes from engineering leaders, founders, and agencies I
                have partnered with to ship high-craft interfaces and scalable
                web platforms.
              </p>

              {/* Trust Metrics Strip */}
              <div className="border-editorial-elevated grid max-w-sm grid-cols-3 gap-3 border-y py-4">
                <div>
                  <p className="text-editorial-text font-mono text-xl font-bold tabular-nums">
                    5.0★
                  </p>
                  <p className="text-editorial-text-500 text-[11px]">
                    Avg Rating
                  </p>
                </div>
                <div>
                  <p className="text-editorial-text font-mono text-xl font-bold tabular-nums">
                    {EDITORIAL_CLIENT_REVIEWS.length}+
                  </p>
                  <p className="text-editorial-text-500 text-[11px]">
                    Verified
                  </p>
                </div>
                <div>
                  <p className="text-editorial-text font-mono text-xl font-bold tabular-nums">
                    UTC+5
                  </p>
                  <p className="text-editorial-text-500 text-[11px]">
                    Global Async
                  </p>
                </div>
              </div>

              {/* Interactive Fog Pocket Status & Accessible Prev/Next Controls */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="border-editorial-elevated bg-editorial-surface/80 text-editorial-text-700 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs backdrop-blur-md">
                  <Sparkles
                    className="text-os-accent h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {activeReview
                      ? `Viewing ${activeReview.name}`
                      : "Hover a card in the mist →"}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous client review"
                    className="border-editorial-elevated bg-editorial-surface text-editorial-text-700 hover:border-os-accent/50 hover:text-editorial-text focus-visible:outline-ring flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next client review"
                    className="border-editorial-elevated bg-editorial-surface text-editorial-text-700 hover:border-os-accent/50 hover:text-editorial-text focus-visible:outline-ring flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Specular Fold Bevel Edge along the 56% -> 38% Diagonal Cut (Desktop) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[22] hidden h-full w-full lg:block"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <defs>
            <linearGradient
              id="editorial-envelope-bevel"
              x1="56%"
              y1="0%"
              x2="38%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="var(--editorial-text)"
                stopOpacity="0.28"
              />
              <stop
                offset="48%"
                stopColor="var(--os-accent)"
                stopOpacity="0.5"
              />
              <stop
                offset="100%"
                stopColor="var(--editorial-text)"
                stopOpacity="0.08"
              />
            </linearGradient>
          </defs>
          <line
            x1="56"
            y1="0"
            x2="38"
            y2="100"
            stroke="url(#editorial-envelope-bevel)"
            strokeWidth="0.22"
          />
        </svg>

        {/* Recessed Right Open Foggy Pocket hosting the 4 Interactive Review Cards */}
        <FogReviewPocket
          reviews={EDITORIAL_CLIENT_REVIEWS}
          activeId={hoveredId}
          pinnedId={pinnedId}
          onHoverCard={setHoveredId}
          onTogglePin={handleTogglePin}
        />
      </div>
    </section>
  );
}
