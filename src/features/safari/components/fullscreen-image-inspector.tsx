"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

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

/**
 * Clean, distraction-free Fullscreen Image Inspector shared by the 100vh
 * Project Detail Showcase and the Classic Technical Case Study blog.
 */
export function FullscreenImageInspector({
  isOpen,
  projectName,
  slides,
  initialIndex,
  onClose,
}: FullscreenImageInspectorProps) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(initialIndex);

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
      } else if (e.key === "ArrowRight" && slides.length > 1) {
        setIndex((prev) => (prev + 1) % slides.length);
      } else if (e.key === "ArrowLeft" && slides.length > 1) {
        setIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, slides.length]);

  if (typeof document === "undefined") return null;

  const safeIndex =
    slides.length > 0
      ? ((index % slides.length) + slides.length) % slides.length
      : 0;
  const active = slides[safeIndex];

  return createPortal(
    <AnimatePresence>
      {isOpen && active ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} fullscreen image inspector`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="bg-showcase-bg/95 text-showcase-ink fixed inset-0 z-[1200] flex flex-col backdrop-blur-2xl"
        >
          {/* Top Minimal Bar */}
          <header className="border-showcase-border flex shrink-0 items-center justify-between gap-4 border-b px-5 py-3.5 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-showcase-accent font-mono text-xs font-semibold tabular-nums">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
              <span className="text-showcase-ink-muted hidden text-xs sm:inline">
                ·
              </span>
              <span className="text-showcase-ink truncate text-sm font-medium">
                {projectName}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close image inspector"
              className="border-showcase-border bg-showcase-surface text-showcase-ink hover:border-showcase-accent focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
            >
              <span>Close</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </header>

          {/* Main Centered Image Stage */}
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-6 sm:px-14"
          >
            {slides.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + slides.length) % slides.length)
                }
                aria-label="Previous image"
                className="border-showcase-border bg-showcase-surface/90 text-showcase-ink hover:border-showcase-accent focus-visible:outline-ring absolute left-3 z-20 flex size-10 items-center justify-center rounded-full border backdrop-blur-md transition-colors focus-visible:outline-2 sm:left-6"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
            ) : null}

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.98 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.98 }
                }
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="showcase-card-frame border-showcase-border bg-showcase-surface relative aspect-[16/10] max-h-[70vh] w-full max-w-[1120px] overflow-hidden rounded-2xl border"
              >
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  sizes="(max-width: 1200px) 92vw, 1120px"
                  className="object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {slides.length > 1 ? (
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
                aria-label="Next image"
                className="border-showcase-border bg-showcase-surface/90 text-showcase-ink hover:border-showcase-accent focus-visible:outline-ring absolute right-3 z-20 flex size-10 items-center justify-center rounded-full border backdrop-blur-md transition-colors focus-visible:outline-2 sm:right-6"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Caption Footer */}
          <footer className="border-showcase-border flex shrink-0 flex-wrap items-center justify-between gap-4 border-t px-5 py-4 sm:px-8">
            <div className="max-w-3xl min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-showcase-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                  {active.tag}
                </span>
                <span className="text-showcase-ink-muted text-xs">·</span>
                <h2 className="text-showcase-ink text-sm font-semibold">
                  {active.title}
                </h2>
              </div>
              <p className="text-showcase-ink-secondary mt-1 text-xs leading-relaxed sm:text-sm">
                {active.caption}
              </p>
            </div>

            <span className="text-showcase-ink-muted hidden font-mono text-[11px] md:inline">
              ← → Navigate · ESC Close
            </span>
          </footer>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
