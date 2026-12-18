"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Mouse, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CaseStudyGallerySlide } from "@/types";

export interface CaseStudyLightboxModalProps {
  isOpen: boolean;
  projectTitle: string;
  slides: readonly CaseStudyGallerySlide[];
  initialIndex: number;
  onClose: () => void;
}

/**
 * Modernized Next.js port of the DB10 `ShowcaseModal` + `useHorizontalScroll`:
 * full-screen portal exhibition translating vertical mouse-wheel scrolling into
 * smooth momentum-based horizontal glides across large uncropped 16:10 screens.
 */
export function CaseStudyLightboxModal({
  isOpen,
  projectTitle,
  slides,
  initialIndex,
  onClose,
}: CaseStudyLightboxModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const targetScrollRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const scrollToSlide = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const container = scrollContainerRef.current;
      if (!container || slides.length === 0) return;
      const clamped = Math.max(0, Math.min(slides.length - 1, index));
      const slideWidth = container.clientWidth;
      const dest = clamped * slideWidth;
      targetScrollRef.current = dest;
      setActiveIndex(clamped);
      container.scrollTo({
        left: dest,
        behavior: prefersReducedMotion ? "auto" : behavior,
      });
    },
    [prefersReducedMotion, slides.length]
  );

  // Sync initial slide position & lock body scroll when opened
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const id = window.requestAnimationFrame(() => {
      scrollToSlide(initialIndex, "auto");
    });

    return () => {
      window.cancelAnimationFrame(id);
      document.body.style.overflow = prevOverflow;
    };
  }, [initialIndex, isOpen, scrollToSlide]);

  // Smooth momentum vertical-wheel -> horizontal-glide translation (DB10 pattern)
  useEffect(() => {
    if (!isOpen) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const animate = () => {
      const el = scrollContainerRef.current;
      if (!el) {
        isAnimatingRef.current = false;
        rafRef.current = null;
        return;
      }

      const diff = targetScrollRef.current - el.scrollLeft;
      if (Math.abs(diff) < 0.75) {
        el.scrollLeft = targetScrollRef.current;
        isAnimatingRef.current = false;
        rafRef.current = null;
        return;
      }

      const progress = Math.min(Math.abs(diff) / 110, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.scrollLeft += diff * eased * 0.16;
      rafRef.current = window.requestAnimationFrame(animate);
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      e.stopPropagation();

      const maxScroll = Math.max(
        0,
        container.scrollWidth - container.clientWidth
      );
      const base = isAnimatingRef.current
        ? targetScrollRef.current
        : container.scrollLeft;
      targetScrollRef.current = Math.max(
        0,
        Math.min(maxScroll, base + e.deltaY * 1.75)
      );

      if (prefersReducedMotion) {
        container.scrollLeft = targetScrollRef.current;
        return;
      }

      if (!isAnimatingRef.current) {
        isAnimatingRef.current = true;
        rafRef.current = window.requestAnimationFrame(animate);
      }
    };

    const handleScroll = () => {
      if (container.clientWidth <= 0) return;
      const idx = Math.round(container.scrollLeft / container.clientWidth);
      setActiveIndex(Math.max(0, Math.min(slides.length - 1, idx)));
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      isAnimatingRef.current = false;
    };
  }, [isOpen, prefersReducedMotion, slides.length]);

  // Keyboard shortcuts: ESC, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") scrollToSlide(activeIndex + 1);
      else if (e.key === "ArrowLeft") scrollToSlide(activeIndex - 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, isOpen, onClose, scrollToSlide]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} fullscreen horizontal gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="bg-canvas/95 fixed inset-0 z-[1200] flex flex-col backdrop-blur-2xl"
        >
          {/* Top Exhibition Bar */}
          <header className="border-divider bg-menubar/85 flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3 backdrop-blur-xl sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-os-accent font-mono text-xs font-semibold tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
              <span className="text-text-primary truncate text-sm font-semibold">
                {projectTitle}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-text-muted hidden items-center gap-1.5 font-mono text-[11px] md:inline-flex">
                <Mouse className="size-3.5" aria-hidden="true" />
                <span>Scroll wheel to glide horizontally · ← → keys</span>
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen gallery"
                className="border-glass-highlight bg-surface-elevated text-text-primary hover:bg-surface focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2"
              >
                <span>Close</span>
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Horizontal Exhibition Track */}
          <div
            ref={scrollContainerRef}
            className="flex min-h-0 flex-1 [scrollbar-width:none] flex-row overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:hidden"
          >
            {slides.map((slide, idx) => (
              <div
                key={slide.id}
                className="flex h-full w-screen shrink-0 flex-col justify-center gap-6 px-5 py-6 sm:px-10 lg:flex-row lg:items-center lg:gap-10 lg:px-14"
              >
                {/* Text Column (DB10 Split Exhibition Aesthetic) */}
                <div className="flex w-full shrink-0 flex-col justify-center space-y-3 lg:w-[30%] lg:max-w-[380px]">
                  <div className="flex items-center gap-2">
                    <span
                      className="bg-os-accent h-px w-8"
                      aria-hidden="true"
                    />
                    <span className="text-os-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                      {String(idx + 1).padStart(2, "0")} · {slide.tag}
                    </span>
                  </div>

                  <h2 className="text-text-primary text-2xl font-bold tracking-tight sm:text-3xl">
                    {slide.title}
                  </h2>

                  <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
                    {slide.caption}
                  </p>
                </div>

                {/* Large Uncropped 16:10 Glass Bezel Frame */}
                <div className="flex min-h-0 flex-1 items-center justify-center">
                  <div className="border-glass-highlight bg-surface/70 shadow-window-focused relative aspect-[16/10] max-h-[68vh] w-full max-w-[1040px] overflow-hidden rounded-2xl border">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      sizes="(max-width: 1024px) 94vw, 1040px"
                      className="object-contain"
                      priority={idx === initialIndex}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Quick-Jump Bar */}
          <footer className="border-divider bg-menubar/85 flex shrink-0 items-center justify-between gap-3 border-t px-4 py-3 backdrop-blur-xl sm:px-8">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous slide"
              className="border-divider bg-surface-elevated text-text-primary hover:bg-surface focus-visible:outline-ring inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-opacity focus-visible:outline-2 disabled:opacity-40"
            >
              <ChevronLeft className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <div className="flex max-w-full [scrollbar-width:none] items-center gap-2 overflow-x-auto py-0.5 [&::-webkit-scrollbar]:hidden">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
                    idx === activeIndex
                      ? "border-os-accent bg-os-accent text-os-accent-foreground font-semibold"
                      : "border-divider bg-surface text-text-secondary hover:text-text-primary"
                  )}
                >
                  {String(idx + 1).padStart(2, "0")} · {slide.tag}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= slides.length - 1}
              aria-label="Next slide"
              className="border-divider bg-surface-elevated text-text-primary hover:bg-surface focus-visible:outline-ring inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-opacity focus-visible:outline-2 disabled:opacity-40"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </button>
          </footer>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
