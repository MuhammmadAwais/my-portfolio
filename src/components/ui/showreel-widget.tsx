"use client";

import * as React from "react";
import Image from "next/image";
import { domMax, LazyMotion, m, useReducedMotion } from "motion/react";
import { Copy, Info, Play } from "lucide-react";
import {
  useMacosMenuStore,
  type ContextMenuEntry,
} from "@/components/ui/macos-menu-store";
import { SHOWREEL_CONFIG } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { useWindowStore } from "@/features/window-manager";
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
 * Luxury Minimalist Sonoma Liquid-Glass Desktop Showreel Widget (`284×174`)
 * with frosted outer glass bezel, concentric inner media canvas, centered
 * translucent Play orb, whisper-quiet bottom metadata line, and native
 * right-click menu. Expands smoothly via `layoutId` into `QuickTimePlayer`.
 */
export function ShowreelWidget({
  variant = "desktop",
  className,
}: ShowreelWidgetProps) {
  const showreelOpen = useWindowStore((s) => s.showreelOpen);
  const openShowreel = useWindowStore((s) => s.openShowreel);
  const openMenu = useMacosMenuStore((s) => s.openMenu);
  const openInfo = useMacosMenuStore((s) => s.openInfo);
  const prefersReducedMotion = useReducedMotion();

  const loopUrl = getOptimizedVideoUrl(SHOWREEL_CONFIG.previewLoopUrl);
  const posterUrl = getVideoPosterUrl(
    SHOWREEL_CONFIG.previewLoopUrl,
    SHOWREEL_CONFIG.posterImage
  );

  const layoutId =
    variant === "desktop" ? "showreel-player-desktop" : undefined;

  const handleContextMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (variant !== "desktop") return;
    e.preventDefault();
    e.stopPropagation();

    const items: ContextMenuEntry[] = [
      {
        kind: "item",
        id: "play-showreel",
        label: "Watch Showreel",
        shortcut: "Space",
        icon: <Play className="size-3.5" />,
        onSelect: openShowreel,
      },
      { kind: "separator", id: "sep-1" },
      {
        kind: "item",
        id: "showreel-info",
        label: "Get Info",
        shortcut: "⌘I",
        icon: <Info className="size-3.5" />,
        onSelect: () =>
          openInfo({
            title: "Showreel.mov",
            kind: "QuickTime Movie Widget",
            icon: "/assets/apps/photos.png",
            subtitle: SHOWREEL_CONFIG.title,
            rows: [
              { label: "Duration", value: SHOWREEL_CONFIG.durationLabel },
              { label: "Format", value: "16:9 HD · 60fps" },
              { label: "Location", value: "Desktop Widget" },
            ],
            summary:
              "Curated engineering & motion showreel highlighting flagship frontend systems, 3D scenes, and full-stack interfaces.",
            primaryAction: {
              label: "Watch Showreel",
              onClick: openShowreel,
            },
            copyUrl: SITE_CONFIG.url,
          }),
      },
      {
        kind: "item",
        id: "copy-portfolio-url",
        label: "Copy Portfolio Link",
        icon: <Copy className="size-3.5" />,
        onSelect: () => void navigator.clipboard.writeText(SITE_CONFIG.url),
      },
    ];

    openMenu(e.clientX, e.clientY, items);
  };

  if (showreelOpen && variant === "desktop") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none h-[174px] w-[284px] opacity-0",
          className
        )}
      />
    );
  }

  return (
    <LazyMotion features={domMax} strict>
      <m.button
        type="button"
        layoutId={prefersReducedMotion ? undefined : layoutId}
        onClick={openShowreel}
        onContextMenu={handleContextMenu}
        aria-label={`Showreel ${SHOWREEL_CONFIG.durationLabel} — ${SHOWREEL_CONFIG.title}`}
        className={cn(
          "macos-widget-card border-glass-highlight bg-foreground dark:bg-canvas shadow-window-focused focus-visible:outline-ring group relative cursor-pointer overflow-hidden border text-left transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.985]",
          variant === "desktop"
            ? "h-[168px] w-[280px] rounded-[20px]"
            : "h-36 w-full rounded-[20px]",
          className
        )}
      >
        {/* Full-Bleed Inner Media Canvas */}
        <div className="relative h-full w-full overflow-hidden rounded-[20px]">
          {loopUrl ? (
            <video
              src={loopUrl}
              poster={posterUrl}
              width={280}
              height={168}
              preload="metadata"
              autoPlay={!prefersReducedMotion}
              muted
              loop
              playsInline
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <Image
              src={posterUrl}
              alt={SHOWREEL_CONFIG.title}
              fill
              loading="eager"
              sizes={
                variant === "desktop"
                  ? "284px"
                  : "(max-width: 768px) 92vw, 284px"
              }
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          )}

          {/* Calm Editorial Legibility Scrim */}
          <div
            aria-hidden="true"
            className="macos-widget-scrim pointer-events-none absolute inset-0"
          />

          {/* Centered Translucent Liquid-Glass Play Orb */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-3">
            <span className="macos-widget-play-orb flex size-11 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:scale-110">
              <Play
                className="ml-0.5 size-4 fill-white text-white"
                aria-hidden="true"
              />
            </span>
          </div>

          {/* Whisper-Quiet Bottom Caption */}
          <div className="pointer-events-none absolute inset-x-3.5 bottom-2.5 flex items-baseline justify-between gap-2">
            <span className="macos-desktop-label text-[12px] font-medium tracking-[-0.01em]">
              Showreel
            </span>
            <span className="macos-desktop-label font-mono text-[11px] font-normal tabular-nums opacity-80">
              {SHOWREEL_CONFIG.durationLabel}
            </span>
          </div>
        </div>
      </m.button>
    </LazyMotion>
  );
}
