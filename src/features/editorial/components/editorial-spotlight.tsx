"use client";

import * as React from "react";
import { useId } from "react";
import { cn } from "@/lib/utils";

export type SpotlightTone =
  "white" | "accent" | "slate" | "daylight-sun" | "daylight-petrol";

const TONE_FILL: Record<SpotlightTone, string> = {
  white: "var(--editorial-spotlight-main)",
  accent: "var(--editorial-accent-bright)",
  slate: "var(--editorial-accent)",
  "daylight-sun": "#ffffff",
  "daylight-petrol": "var(--editorial-accent)",
};

const TONE_OPACITY: Record<SpotlightTone, number> = {
  white: 0.14,
  accent: 0.18,
  slate: 0.12,
  "daylight-sun": 0.42,
  "daylight-petrol": 0.11,
};

export interface EditorialSpotlightProps {
  className?: string;
  tone?: SpotlightTone;
}

/**
 * Volumetric SVG spotlight beam adapted from `portfolio-main/Spotlight.tsx`
 * with unique per-instance `<filter>` IDs and Obsidian Dark `@theme` tones.
 */
export function EditorialSpotlight({
  className,
  tone = "white",
}: EditorialSpotlightProps) {
  const rawId = useId();
  const filterId = `editorial-spotlight-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "animate-editorial-spotlight pointer-events-none absolute z-0 h-[169%] w-[138%] opacity-0 lg:w-[84%]",
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter={`url(#${filterId})`}>
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={TONE_FILL[tone]}
          fillOpacity={TONE_OPACITY[tone]}
        />
      </g>
      <defs>
        <filter
          id={filterId}
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur stdDeviation="151" result="effect1_foregroundBlur" />
        </filter>
      </defs>
    </svg>
  );
}
