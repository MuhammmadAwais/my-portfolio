"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { EDITORIAL_CLIENT_REVIEWS } from "@/features/editorial/data/editorial-data";
import { DiagonalRibbons } from "@/features/editorial/components/diagonal-ribbons";
import { FogReviewPocket } from "@/features/editorial/components/fog-review-pocket";
import { cn } from "@/lib/utils";

/**
 * Architectural 3D Open-Envelope Client Reviews stage:
 * - Deep obsidian-basalt Left Upper Flap (`download.webp` deeply darkened to match
 *   our dark editorial palette) casting a 3D overhang shadow onto the studio-lit right pocket
 * - Continuous infinite linear vertical marquee columns (`camp` pattern) on the right
 * - Diagonal Petrol-Blue animated ribbon forming the angled bottom boundary of
 *   the section so everything beneath it flows seamlessly into `#010103` Work Experience.
 * - Pauses all infinite fog & ribbon compositor keyframes whenever scrolled offscreen.
 */
export function EditorialClients() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "160px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      aria-label="Client Reviews and Testimonials"
      className={cn(
        "editorial-pocket-pit editorial-defer-section border-editorial-elevated relative left-1/2 mt-20 mb-6 w-screen -translate-x-1/2 overflow-hidden border-t",
        !inView && "[&_*]:[animation-play-state:paused]"
      )}
    >
      {/* Right-Side Studio Lighting & Subtle Atmospheric Mist (preserved) */}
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

      {/* Full-bleed Crossed Ribbons + Angled Bottom Boundary into #010103 */}
      <DiagonalRibbons />

      <div className="relative mx-auto min-h-[720px] w-full max-w-[1600px]">
        {/* Elevated Architectural Left Flap (Bright Ivory in Light Mode / Deep Obsidian in Dark Mode) */}
        <div className="editorial-envelope-shadow relative z-20 lg:pointer-events-none lg:absolute lg:inset-0">
          <div className="editorial-envelope-flap relative flex h-full w-full flex-col justify-center overflow-hidden px-6 pt-16 pb-20 sm:px-10 lg:px-16 lg:pt-16 lg:pb-32">
            {/* Solid base matching crisp ivory flap (light) or obsidian flap (dark) */}
            <div
              aria-hidden="true"
              className="bg-editorial-surface dark:bg-editorial-bg pointer-events-none absolute inset-0"
            />
            {/* Stone grain tuned softly for Light Mode and richly for Dark Mode */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.035] mix-blend-luminosity contrast-125 dark:opacity-[0.16]"
              style={{
                backgroundImage: 'url("/assets/textures/download.webp")',
              }}
            />
            <div
              aria-hidden="true"
              className="dark:from-editorial-elevated/35 dark:via-editorial-bg/50 dark:to-editorial-bg/80 pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/[0.02]"
            />

            <div className="pointer-events-auto relative z-10 max-w-sm space-y-5 lg:max-w-[33%]">
              <p className="text-editorial-text-500 font-mono text-[11px] tracking-[0.22em] uppercase">
                04 / Reviews
              </p>

              <h2 className="text-editorial-text font-sans text-3xl leading-[1.12] font-semibold tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
                Words from <br />
                people we&apos;ve{" "}
                <em className="editorial-serif-accent cursor-default">
                  built with.
                </em>
              </h2>

              <p className="text-editorial-text-600 text-sm leading-relaxed">
                Trusted by founders and product teams shipping modern web
                interfaces and full-stack platforms.
              </p>
            </div>
          </div>
        </div>

        {/* Subtle Architectural Fold Edge along the 50% -> 34% Diagonal Cut */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[22] hidden h-full w-full lg:block"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <defs>
            <linearGradient
              id="editorial-envelope-bevel"
              x1="50%"
              y1="0%"
              x2="34%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="var(--editorial-text)"
                stopOpacity="0.16"
              />
              <stop
                offset="50%"
                stopColor="var(--editorial-text)"
                stopOpacity="0.09"
              />
              <stop
                offset="100%"
                stopColor="var(--editorial-text)"
                stopOpacity="0.02"
              />
            </linearGradient>
          </defs>
          <line
            x1="50"
            y1="0"
            x2="34"
            y2="100"
            stroke="url(#editorial-envelope-bevel)"
            strokeWidth="0.15"
          />
        </svg>

        {/* Right Open Pocket: 2-Column Infinite Linear Vertical Marquee */}
        <FogReviewPocket reviews={EDITORIAL_CLIENT_REVIEWS} />
      </div>
    </section>
  );
}
