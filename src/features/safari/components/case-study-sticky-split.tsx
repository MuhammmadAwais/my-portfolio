"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownUp, Expand } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CaseStudyStoryChapter } from "@/types";

export interface CaseStudyStickySplitProps {
  chapters: readonly CaseStudyStoryChapter[];
  onInspectImage: (image: string, title: string, caption: string) => void;
  mode: "window" | "page";
}

/**
 * Refined Next.js port of the DB10 two-column sticky storytelling choreography:
 * narrative chapters scroll cleanly on the left while the unified 16:10 glass
 * bezel cross-fades to the matching screen on the right (with tall-capture
 * vertical scroll-glide support).
 */
export function CaseStudyStickySplit({
  chapters,
  onInspectImage,
  mode,
}: CaseStudyStickySplitProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [panBottom, setPanBottom] = useState(false);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (chapters.length <= 1) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number(entry.target.getAttribute("data-chapter-index"));
          if (Number.isFinite(idx)) {
            setActiveIndex(idx);
            setPanBottom(false);
          }
        }
      },
      {
        rootMargin: "-32% 0px -48% 0px",
        threshold: 0.15,
      }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [chapters.length]);

  if (chapters.length === 0) return null;

  const safeIndex = Math.min(activeIndex, chapters.length - 1);
  const activeChapter = chapters[safeIndex];
  const useTwoColumns = mode === "page";

  return (
    <section aria-label="Product & UX Narrative" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-os-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
            01 · Product &amp; UX Decisions
          </p>
          <h2 className="text-text-primary mt-1 text-xl font-bold tracking-tight sm:text-2xl">
            How the interface &amp; flows work
          </h2>
        </div>
        <span className="text-text-muted font-mono text-[11px]">
          Scroll chapters or click any card
        </span>
      </div>

      <div
        className={cn(
          "grid gap-6",
          useTwoColumns
            ? "lg:grid-cols-12 lg:items-start lg:gap-8"
            : "grid-cols-1"
        )}
      >
        {/* Left Column: Scannable Narrative Chapters */}
        <div
          className={cn(
            "space-y-4",
            useTwoColumns ? "lg:col-span-5 lg:space-y-6" : ""
          )}
        >
          {chapters.map((chapter, index) => {
            const isActive = index === safeIndex;
            return (
              <div
                key={chapter.id}
                ref={(el) => {
                  chapterRefs.current[index] = el;
                }}
                data-chapter-index={index}
                onClick={() => {
                  setActiveIndex(index);
                  setPanBottom(false);
                }}
                className={cn(
                  "cursor-pointer rounded-2xl border p-5 transition-all duration-300",
                  isActive
                    ? "border-os-accent/60 bg-surface-elevated/85 shadow-window"
                    : "border-divider bg-surface-muted/55 hover:border-glass-border hover:bg-surface-muted/85"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-os-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                    {String(index + 1).padStart(2, "0")} · {chapter.tag}
                  </span>
                  {chapter.isTallScroll ? (
                    <span className="border-divider bg-surface text-text-muted rounded-full border px-2 py-0.5 font-mono text-[10px]">
                      Full-Page Capture
                    </span>
                  ) : null}
                </div>

                <h3 className="text-text-primary mt-2 text-base font-semibold tracking-tight sm:text-lg">
                  {chapter.title}
                </h3>

                <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                  {chapter.body}
                </p>

                {/* Inline 16:10 preview on mobile / macOS window mode */}
                <div
                  className={cn(
                    "border-divider bg-canvas relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border",
                    useTwoColumns ? "lg:hidden" : "block"
                  )}
                >
                  <Image
                    src={chapter.image}
                    alt={chapter.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover object-top"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectImage(
                        chapter.image,
                        chapter.title,
                        chapter.body
                      );
                    }}
                    className="border-glass-highlight bg-window/85 text-text-primary absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md"
                  >
                    <Expand className="size-3" aria-hidden="true" />
                    <span>Inspect</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column (Desktop Page Mode): Sticky Unified 16:10 Glass Bezel */}
        {useTwoColumns && activeChapter ? (
          <div className="sticky top-20 hidden lg:col-span-7 lg:block">
            <div className="border-glass-highlight bg-surface/75 shadow-window-focused overflow-hidden rounded-3xl border p-3">
              <div className="border-divider bg-canvas relative aspect-[16/10] w-full overflow-hidden rounded-2xl border">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.985 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.01 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    {activeChapter.isTallScroll ? (
                      <div className="relative h-full w-full overflow-hidden">
                        {/* Tall full-page scroll-glide capture */}
                        <Image
                          src={activeChapter.image}
                          alt={activeChapter.title}
                          width={1400}
                          height={2200}
                          sizes="720px"
                          className={cn(
                            "h-auto w-full transition-transform duration-[2600ms] ease-in-out",
                            panBottom ? "-translate-y-[46%]" : "translate-y-0"
                          )}
                        />
                      </div>
                    ) : (
                      <Image
                        src={activeChapter.image}
                        alt={activeChapter.title}
                        fill
                        sizes="720px"
                        className="object-cover object-top"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Action Strip */}
                <div className="from-canvas/85 pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t to-transparent p-3.5">
                  <span className="border-glass-border bg-window/85 text-text-primary rounded-full border px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md">
                    {String(safeIndex + 1).padStart(2, "0")} ·{" "}
                    {activeChapter.tag}
                  </span>

                  <div className="pointer-events-auto flex items-center gap-2">
                    {activeChapter.isTallScroll ? (
                      <button
                        type="button"
                        onClick={() => setPanBottom((prev) => !prev)}
                        className="border-glass-highlight bg-window/90 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md transition-colors focus-visible:outline-2"
                      >
                        <ArrowDownUp
                          className="text-os-accent size-3.5"
                          aria-hidden="true"
                        />
                        <span>
                          {panBottom ? "Scroll to Top" : "Pan Full Page"}
                        </span>
                      </button>
                    ) : null}

                    <button
                      type="button"
                      onClick={() =>
                        onInspectImage(
                          activeChapter.image,
                          activeChapter.title,
                          activeChapter.body
                        )
                      }
                      className="border-glass-highlight bg-window/90 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md transition-colors focus-visible:outline-2"
                    >
                      <Expand
                        className="text-os-accent size-3.5"
                        aria-hidden="true"
                      />
                      <span>Fullscreen</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
