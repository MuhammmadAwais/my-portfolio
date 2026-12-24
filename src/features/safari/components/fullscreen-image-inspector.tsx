"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AnimatePresence,
  domMax,
  LazyMotion,
  m,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InspectorSlide {
  id: string;
  image: string;
  title: string;
  tag: string;
  caption: string;
}

export interface FullscreenImageInspectorProps {
  isOpen: boolean;
  projectName: string;
  slides: readonly InspectorSlide[];
  initialIndex: number;
  onClose: () => void;
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction === 0 ? 0 : direction > 0 ? 28 : -28,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction === 0 ? 0 : direction > 0 ? -28 : 28,
    scale: 0.985,
  }),
};

/**
 * Museum-grade minimalist luxury Fullscreen Image Preview modal:
 * - Zero header/footer divider bars, zero double letterboxing, zero shortcut clutter
 * - Frameless floating plate (`max-h-[78vh] max-w-[88vw]`) with theme-aware glass backdrop
 * - Smooth directional transitions, horizontal swipe drag, and `1x <-> 1.65x` click-to-zoom
 *   with cursor-tracked pan for effortless UI/architecture inspection
 */
export function FullscreenImageInspector({
  isOpen,
  projectName,
  slides,
  initialIndex,
  onClose,
}: FullscreenImageInspectorProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [navState, setNavState] = useState<{
    index: number;
    direction: number;
  }>({
    index: initialIndex,
    direction: 0,
  });
  const [isZoomed, setIsZoomed] = useState(false);
  const [origin, setOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });

  const didDragRef = useRef(false);
  const plateRef = useRef<HTMLDivElement>(null);

  const navigateBy = useCallback(
    (delta: number) => {
      if (slides.length <= 1) return;
      setIsZoomed(false);
      setOrigin({ x: 50, y: 50 });
      setNavState((prev) => ({
        index: (prev.index + delta + slides.length) % slides.length,
        direction: delta > 0 ? 1 : -1,
      }));
    },
    [slides.length]
  );

  const jumpTo = useCallback(
    (targetIdx: number) => {
      if (targetIdx === navState.index || slides.length <= 1) return;
      setIsZoomed(false);
      setOrigin({ x: 50, y: 50 });
      setNavState((prev) => ({
        index: targetIdx,
        direction: targetIdx > prev.index ? 1 : -1,
      }));
    },
    [navState.index, slides.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        navigateBy(1);
      } else if (e.key === "ArrowLeft") {
        navigateBy(-1);
      } else if (e.key === "z" || e.key === "Z") {
        setIsZoomed((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, navigateBy, onClose]);

  if (typeof document === "undefined") return null;

  const safeIndex =
    slides.length > 0
      ? ((navState.index % slides.length) + slides.length) % slides.length
      : 0;
  const active = slides[safeIndex];

  const handlePlatePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isZoomed || !plateRef.current) return;
    const rect = plateRef.current.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({
      x: Math.max(8, Math.min(92, rawX)),
      y: Math.max(8, Math.min(92, rawY)),
    });
  };

  const handlePlateClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (!isZoomed && plateRef.current) {
      const rect = plateRef.current.getBoundingClientRect();
      const rawX = ((e.clientX - rect.left) / rect.width) * 100;
      const rawY = ((e.clientY - rect.top) / rect.height) * 100;
      setOrigin({
        x: Math.max(10, Math.min(90, rawX)),
        y: Math.max(10, Math.min(90, rawY)),
      });
    } else {
      setOrigin({ x: 50, y: 50 });
    }
    setIsZoomed((prev) => !prev);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 12) {
      didDragRef.current = true;
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 120);
    }
    if (info.offset.x < -55 || info.velocity.x < -320) {
      navigateBy(1);
    } else if (info.offset.x > 55 || info.velocity.x > 320) {
      navigateBy(-1);
    }
  };

  return createPortal(
    <LazyMotion features={domMax} strict>
      <AnimatePresence>
        {isOpen && active ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} image preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
            onClick={onClose}
            className="inspector-backdrop text-showcase-ink fixed inset-0 z-[1200] flex items-center justify-center overflow-hidden select-none"
          >
            {/* Top-Left: Whisper-Quiet Numeric Index */}
            {slides.length > 1 ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="text-showcase-ink-muted pointer-events-none fixed top-6 left-6 z-30 font-mono text-xs tracking-[0.2em] tabular-nums sm:top-8 sm:left-10"
              >
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </div>
            ) : null}

            {/* Top-Right: Bare Sculptural Zoom & Close Icons */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="fixed top-5 right-5 z-30 flex items-center gap-1 sm:top-7 sm:right-9"
            >
              <button
                type="button"
                onClick={() => {
                  if (isZoomed) setOrigin({ x: 50, y: 50 });
                  setIsZoomed((prev) => !prev);
                }}
                aria-label={
                  isZoomed ? "Reset zoom" : "Zoom in to inspect detail"
                }
                className="text-showcase-ink-muted hover:text-showcase-ink hover:bg-showcase-ink/[0.06] focus-visible:outline-ring inline-flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2"
              >
                {isZoomed ? (
                  <ZoomOut
                    className="size-[18px]"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                ) : (
                  <ZoomIn
                    className="size-[18px]"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="group text-showcase-ink-muted hover:text-showcase-ink hover:bg-showcase-ink/[0.06] focus-visible:outline-ring inline-flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2"
              >
                <X
                  className="size-5 transition-transform duration-300 ease-out group-hover:rotate-90"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Left Bare Edge Arrow */}
            {slides.length > 1 ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateBy(-1);
                }}
                aria-label="Previous image"
                className="group text-showcase-ink focus-visible:outline-ring fixed left-2 z-30 flex size-12 cursor-pointer items-center justify-center rounded-full opacity-35 transition-all duration-200 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 sm:left-7"
              >
                <ChevronLeft
                  className="size-6 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            ) : null}

            {/* Centered Frameless Photograph Plate (Zero Letterbox Chrome) */}
            <div className="relative flex h-full w-full items-center justify-center px-12 py-20 sm:px-20 sm:py-24">
              <AnimatePresence
                mode="wait"
                initial={false}
                custom={navState.direction}
              >
                <m.div
                  key={active.id}
                  custom={navState.direction}
                  variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                  initial={prefersReducedMotion ? { opacity: 1 } : "enter"}
                  animate={prefersReducedMotion ? { opacity: 1 } : "center"}
                  exit={prefersReducedMotion ? { opacity: 1 } : "exit"}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  drag={!isZoomed && slides.length > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  ref={plateRef}
                  onClick={handlePlateClick}
                  onPointerMove={handlePlatePointerMove}
                  className={cn(
                    "inspector-plate relative overflow-hidden rounded-xl",
                    isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                  )}
                >
                  <m.div
                    animate={{
                      scale: isZoomed ? 1.65 : 1,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 260,
                            damping: 28,
                            mass: 0.5,
                          }
                    }
                    style={{
                      transformOrigin: `${origin.x}% ${origin.y}%`,
                    }}
                    className="will-change-transform"
                  >
                    <Image
                      src={active.image}
                      alt={active.title}
                      width={1600}
                      height={1000}
                      sizes="(max-width: 1400px) 88vw, 1440px"
                      priority
                      draggable={false}
                      className="block h-auto max-h-[78vh] w-auto max-w-[88vw] object-contain"
                    />
                  </m.div>
                </m.div>
              </AnimatePresence>
            </div>

            {/* Right Bare Edge Arrow */}
            {slides.length > 1 ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateBy(1);
                }}
                aria-label="Next image"
                className="group text-showcase-ink focus-visible:outline-ring fixed right-2 z-30 flex size-12 cursor-pointer items-center justify-center rounded-full opacity-35 transition-all duration-200 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 sm:right-7"
              >
                <ChevronRight
                  className="size-6 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            ) : null}

            {/* Bottom Whisper Float: Single-Line Title + Hairline Slide Dashes */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-x-0 bottom-5 z-30 flex flex-col items-center gap-3 px-6 sm:bottom-7"
            >
              <p className="text-showcase-ink-secondary max-w-xl truncate text-center text-xs font-medium tracking-[-0.01em] sm:text-sm">
                {active.title}
              </p>

              {slides.length > 1 ? (
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Slide selector"
                >
                  {slides.map((slide, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View image ${idx + 1}: ${slide.title}`}
                        onClick={() => jumpTo(idx)}
                        className="group/dash flex h-4 cursor-pointer items-center px-0.5 focus:outline-none"
                      >
                        <span
                          className={cn(
                            "block h-[2px] rounded-full transition-all duration-300 ease-out",
                            isActive
                              ? "bg-showcase-ink w-10"
                              : "bg-showcase-ink/25 group-hover/dash:bg-showcase-ink/55 w-5"
                          )}
                        />
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>,
    document.body
  );
}
