"use client";

import * as React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EDITORIAL_CLIENT_REVIEWS } from "@/features/editorial/data/editorial-data";
import { DiagonalRibbons } from "@/features/editorial/components/diagonal-ribbons";
import { FogReviewPocket } from "@/features/editorial/components/fog-review-pocket";

/**
 * Architectural 3D Open-Envelope Client Reviews stage using real honed stone,
 * Carrara marble, and matte petrol-teal textures with directional studio
 * lighting and restrained minimal editorial typography (zero neon glows).
 */
export function EditorialClients() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [pinnedId, setPinnedId] = useState<number | null>(null);

  const activeId = pinnedId ?? hoveredId;
  const activeIndex = EDITORIAL_CLIENT_REVIEWS.findIndex(
    (r) => r.id === activeId
  );
  const activeReview =
    activeIndex >= 0 ? EDITORIAL_CLIENT_REVIEWS[activeIndex] : null;

  const handleTogglePin = (id: number) => {
    setPinnedId((prev) => (prev === id ? null : id));
    setHoveredId(id);
  };

  const handleStep = (direction: -1 | 1) => {
    const nextIndex =
      activeIndex === -1
        ? direction === 1
          ? 0
          : EDITORIAL_CLIENT_REVIEWS.length - 1
        : (activeIndex + direction + EDITORIAL_CLIENT_REVIEWS.length) %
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
      className="editorial-pocket-pit border-editorial-elevated relative left-1/2 my-20 w-screen -translate-x-1/2 overflow-hidden border-y"
    >
      {/* Seamless Full-Stage Atmospheric Mist (no rectangular cutoff box) */}
      <div
        aria-hidden="true"
        className="editorial-fog-plume-a animate-editorial-fog-a pointer-events-none absolute -inset-12 z-[1] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="editorial-fog-plume-b animate-editorial-fog-b pointer-events-none absolute -inset-12 z-[2] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="editorial-mist-haze pointer-events-none absolute inset-0 z-[3]"
      />

      <div className="relative mx-auto min-h-[720px] w-full max-w-[1600px]">
        {/* Crossed Matte Stone & Petrol Ribbons weaving across the diagonal seam */}
        <DiagonalRibbons />

        {/* Elevated Left Upper Flap (Honed Stone Plane casting 3D diagonal shadow) */}
        <div className="editorial-envelope-shadow relative z-20 lg:pointer-events-none lg:absolute lg:inset-0">
          <div className="editorial-envelope-flap relative flex h-full w-full flex-col justify-center px-6 pt-16 pb-20 sm:px-10 lg:px-16 lg:py-20">
            <div className="pointer-events-auto max-w-sm space-y-6 lg:max-w-[34%]">
              <p className="text-editorial-text-500 font-mono text-[11px] tracking-[0.22em] uppercase">
                04 / Reviews
              </p>

              <h2 className="text-editorial-text font-sans text-3xl leading-[1.12] font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem]">
                Words from <br />
                people we&apos;ve{" "}
                <span className="font-display text-editorial-text-700 font-normal italic">
                  built with.
                </span>
              </h2>

              <p className="text-editorial-text-600 text-sm leading-relaxed">
                {activeReview
                  ? `${activeReview.name} — ${activeIndex + 1} / ${EDITORIAL_CLIENT_REVIEWS.length}`
                  : "Hover a card in the mist to bring it forward."}
              </p>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous client review"
                  className="border-editorial-text/15 bg-editorial-bg/40 text-editorial-text-700 hover:border-editorial-text/35 hover:text-editorial-text focus-visible:outline-ring flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next client review"
                  className="border-editorial-text/15 bg-editorial-bg/40 text-editorial-text-700 hover:border-editorial-text/35 hover:text-editorial-text focus-visible:outline-ring flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Matte Stone Fold Edge along the 52% -> 34% Diagonal Cut (Desktop) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[22] hidden h-full w-full lg:block"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <defs>
            <linearGradient
              id="editorial-envelope-bevel"
              x1="52%"
              y1="0%"
              x2="34%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="var(--editorial-text)"
                stopOpacity="0.24"
              />
              <stop
                offset="50%"
                stopColor="var(--editorial-text)"
                stopOpacity="0.12"
              />
              <stop
                offset="100%"
                stopColor="var(--editorial-text)"
                stopOpacity="0.04"
              />
            </linearGradient>
          </defs>
          <line
            x1="52"
            y1="0"
            x2="34"
            y2="100"
            stroke="url(#editorial-envelope-bevel)"
            strokeWidth="0.18"
          />
        </svg>

        {/* Recessed Open Pocket hosting 4 Honed Stone -> Illuminated Marble Review Cards */}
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
