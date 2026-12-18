"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MoveHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CaseStudyGallerySlide } from "@/types";

export interface ProjectCarousel3DProps {
  slides: readonly CaseStudyGallerySlide[];
  onInspectSlide: (slide: CaseStudyGallerySlide) => void;
  compact?: boolean;
}

function normalizeDelta(diff: number, total: number): number {
  let d = ((diff % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
}

/**
 * Pure CSS 3D cylindrical/orbital showcase strip (zero extra WebGL `<Canvas>`).
 * Displays unified 16:10 glass-bezel UI captures with pointer-drag inertia,
 * keyboard/button stepping, and click-to-inspect into the horizontal lightbox.
 */
export function ProjectCarousel3D({
  slides,
  onInspectSlide,
  compact = false,
}: ProjectCarousel3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const pointerStartXRef = useRef<number | null>(null);
  const draggedDistanceRef = useRef(0);

  const count = slides.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;
  const activeSlide = slides[safeIndex];

  const step = useCallback(
    (delta: number) => {
      if (count <= 1) return;
      setActiveIndex((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  // Subtle ambient auto-advance that immediately pauses on hover, drag, or reduced-motion
  useEffect(() => {
    if (prefersReducedMotion || isHovering || isDragging || count <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => window.clearInterval(id);
  }, [count, isDragging, isHovering, prefersReducedMotion]);

  if (count === 0 || !activeSlide) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || count <= 1) return;
    pointerStartXRef.current = e.clientX;
    draggedDistanceRef.current = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    draggedDistanceRef.current = Math.abs(dx);
    setDragOffset(Math.max(-220, Math.min(220, dx)));
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (Math.abs(dx) > 48) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const cardWidthClass = compact
    ? "w-[74%] sm:w-[62%]"
    : "w-[84%] sm:w-[68%] lg:w-[58%]";
  const stageHeightClass = compact
    ? "h-[240px] sm:h-[310px]"
    : "h-[260px] sm:h-[370px] lg:h-[440px]";
  const radius = compact ? 270 : 420;
  const spreadStep = count <= 3 ? 50 : Math.min(46, 260 / count);
  const dragAngleShift = dragOffset * 0.14;

  return (
    <section
      aria-label="Interactive 3D Interface Carousel"
      className="border-divider bg-surface/55 relative overflow-hidden rounded-3xl border p-4 sm:p-6"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Top Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="border-glass-border bg-surface-elevated text-os-accent inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-wider uppercase">
            <MoveHorizontal className="size-3" aria-hidden="true" />
            <span>3D Interface Orbit</span>
          </span>
          <span className="text-text-muted hidden font-mono text-[11px] sm:inline">
            Drag to rotate · Click center to inspect fullscreen
          </span>
        </div>

        <button
          type="button"
          onClick={() => onInspectSlide(activeSlide)}
          className="border-glass-highlight bg-surface-elevated text-text-primary hover:bg-surface focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
        >
          <Expand className="text-os-accent size-3.5" aria-hidden="true" />
          <span>Fullscreen Gallery ({count})</span>
        </button>
      </div>

      {/* 3D Perspective Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Project screens"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={cn(
          "relative flex w-full touch-pan-y items-center justify-center select-none",
          stageHeightClass,
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ perspective: compact ? "1100px" : "1500px" }}
      >
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {slides.map((slide, index) => {
            const rel = normalizeDelta(index - safeIndex, count);
            const isFront = rel === 0;
            const angleDeg = rel * spreadStep + dragAngleShift;
            const angleRad = (angleDeg * Math.PI) / 180;
            const depthFactor = Math.cos(angleRad);
            const isVisible = Math.abs(rel) <= 2;

            // Arc positioning along a curved 3D cylinder
            const translateX = Math.sin(angleRad) * radius;
            const translateZ = (depthFactor - 1) * (compact ? 180 : 280);
            const rotateY = prefersReducedMotion ? 0 : -angleDeg * 0.65;
            const scale = 0.8 + Math.max(0, depthFactor) * 0.2;
            const opacity = isVisible
              ? Math.max(0.28, Math.min(1, 0.25 + depthFactor * 0.78))
              : 0;
            const zIndex = Math.round(50 + depthFactor * 40);

            return (
              <button
                key={slide.id}
                type="button"
                aria-label={
                  isFront
                    ? `Inspect ${slide.title} in fullscreen gallery`
                    : `Rotate to ${slide.title}`
                }
                aria-current={isFront ? "true" : undefined}
                tabIndex={isVisible ? 0 : -1}
                onClick={() => {
                  if (draggedDistanceRef.current > 12) return;
                  if (isFront) {
                    onInspectSlide(slide);
                  } else {
                    setActiveIndex(index);
                  }
                }}
                style={{
                  transform: `translate3d(${translateX.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                  opacity,
                  zIndex,
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className={cn(
                  "group border-glass-highlight bg-canvas shadow-window-focused focus-visible:outline-ring absolute aspect-[16/10] overflow-hidden rounded-2xl border text-left focus-visible:outline-2",
                  cardWidthClass,
                  isDragging
                    ? "transition-none"
                    : "transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                )}
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes={
                    compact
                      ? "(max-width: 768px) 80vw, 500px"
                      : "(max-width: 768px) 90vw, 720px"
                  }
                  draggable={false}
                  className="object-cover object-top"
                />

                {/* Subtle glass sheen & hover cue on front card */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "from-canvas/85 via-canvas/10 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent transition-opacity duration-300",
                    isFront ? "opacity-70 group-hover:opacity-90" : "opacity-55"
                  )}
                />

                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-4 sm:bottom-3.5">
                  <div className="min-w-0">
                    <span className="border-glass-border bg-window/80 text-os-accent inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium backdrop-blur-md">
                      {slide.tag}
                    </span>
                    <p className="text-text-primary mt-1 truncate text-xs font-semibold sm:text-sm">
                      {slide.title}
                    </p>
                  </div>

                  {isFront ? (
                    <span className="border-glass-highlight bg-window/85 text-text-primary hidden shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-medium backdrop-blur-md sm:inline-flex">
                      <Expand className="size-3" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls & Live Story Caption */}
      <div className="border-divider mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-os-accent font-mono text-xs font-semibold tabular-nums">
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
            <h3 className="text-text-primary truncate text-sm font-semibold">
              {activeSlide.title}
            </h3>
          </div>
          <p className="text-text-secondary mt-0.5 line-clamp-2 text-xs leading-relaxed">
            {activeSlide.caption}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-1.5 sm:flex" role="tablist">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`View slide ${idx + 1}: ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  idx === safeIndex
                    ? "bg-os-accent w-6"
                    : "bg-surface-elevated hover:bg-text-muted w-1.5"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous screen"
            className="border-divider bg-surface-elevated text-text-primary hover:bg-surface focus-visible:outline-ring flex size-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-2"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next screen"
            className="border-divider bg-surface-elevated text-text-primary hover:bg-surface focus-visible:outline-ring flex size-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-2"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
