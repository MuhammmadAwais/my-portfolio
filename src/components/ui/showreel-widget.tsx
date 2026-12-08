"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import { SHOWREEL_CONFIG } from "@/config/portfolio-data";
import { QuickTimePlayer } from "@/components/ui/quicktime-player";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import { cn } from "@/lib/utils";

export interface ShowreelWidgetProps {
  variant?: "desktop" | "mobile";
  className?: string;
}

/**
 * Sonoma Liquid-Glass Desktop Showreel Widget (`280x176`) and compact iOS
 * Home Screen Showreel Card, expanding with shared-element `layoutId` into `QuickTimePlayer`.
 */
export function ShowreelWidget({
  variant = "desktop",
  className,
}: ShowreelWidgetProps) {
  const [playerOpen, setPlayerOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const loopUrl = getOptimizedVideoUrl(SHOWREEL_CONFIG.previewLoopUrl);
  const posterUrl = getVideoPosterUrl(
    SHOWREEL_CONFIG.previewLoopUrl,
    SHOWREEL_CONFIG.posterImage
  );

  const layoutId =
    variant === "mobile" ? "showreel-player-mobile" : "showreel-player-desktop";

  return (
    <>
      {playerOpen ? (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none opacity-0",
            variant === "desktop" ? "h-[176px] w-[280px]" : "h-36 w-full",
            className
          )}
        />
      ) : (
        <motion.button
          type="button"
          layoutId={prefersReducedMotion ? undefined : layoutId}
          onClick={() => setPlayerOpen(true)}
          aria-label={`Watch ${SHOWREEL_CONFIG.title}`}
          className={cn(
            "border-glass-highlight bg-window/65 shadow-window focus-visible:outline-ring group hover:shadow-window-focused relative overflow-hidden border text-left backdrop-blur-2xl transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.985]",
            variant === "desktop"
              ? "rounded-widget h-[176px] w-[280px]"
              : "h-36 w-full rounded-[22px]",
            className
          )}
        >
          {loopUrl ? (
            <video
              src={loopUrl}
              poster={posterUrl}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <Image
              src={posterUrl}
              alt={SHOWREEL_CONFIG.title}
              fill
              sizes={variant === "desktop" ? "280px" : "100vw"}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}

          <div
            aria-hidden="true"
            className="from-canvas/85 via-canvas/25 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
          />

          <span className="border-glass-border bg-window/75 text-text-primary absolute top-2.5 right-2.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium backdrop-blur-md">
            Showreel
          </span>

          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
            <span className="border-glass-highlight bg-window/85 text-text-primary inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-xl">
              <Play
                className="text-os-accent fill-os-accent size-3"
                aria-hidden="true"
              />
              <span>
                {variant === "desktop" ? "Watch Showreel" : "Watch"} ·{" "}
                <span className="font-mono tabular-nums">
                  {SHOWREEL_CONFIG.durationLabel}
                </span>
              </span>
            </span>
          </div>
        </motion.button>
      )}

      <QuickTimePlayer
        open={playerOpen}
        onClose={() => setPlayerOpen(false)}
        layoutId={layoutId}
      />
    </>
  );
}
