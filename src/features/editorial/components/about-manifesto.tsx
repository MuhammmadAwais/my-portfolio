"use client";

import * as React from "react";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

interface ManifestoToken {
  text: string;
  highlight?: boolean;
  note?: string;
}

const MANIFESTO_SEGMENTS: readonly ManifestoToken[] = [
  { text: "I’m Awais — a" },
  {
    text: "Lead Frontend Engineer",
    highlight: true,
    note: "Frontend architecture & team mentorship",
  },
  { text: "crafting" },
  {
    text: "interfaces that convert",
    highlight: true,
    note: "Conversion-focused UX & 60fps polish",
  },
  { text: "and" },
  {
    text: "scalable web systems.",
    highlight: true,
    note: "Multi-app ecosystems & strict boundaries",
  },
  { text: "Across nearly three years and" },
  {
    text: "15+ shipped products,",
    highlight: true,
    note: "SaaS, marketplaces & client flagships",
  },
  { text: "I bridge" },
  {
    text: "design psychology",
    highlight: true,
    note: "Typography, hierarchy & fluid motion",
  },
  { text: "with" },
  {
    text: "system architecture",
    highlight: true,
    note: "Realtime state, WebSockets & Workers",
  },
  { text: "— pairing React, Next.js, and GSAP with growing" },
  {
    text: "full-stack depth",
    highlight: true,
    note: "Supabase, Firebase, Node.js & APIs",
  },
  { text: "for ambitious teams worldwide." },
];

interface FlattenedWord {
  id: string;
  word: string;
  highlight: boolean;
  note?: string;
}

const FLATTENED_WORDS: readonly FlattenedWord[] = MANIFESTO_SEGMENTS.flatMap(
  (segment, segIdx) =>
    segment.text.split(" ").map((word, wordIdx) => ({
      id: `${segIdx}-${wordIdx}-${word}`,
      word,
      highlight: Boolean(segment.highlight),
      note: segment.note,
    }))
);

const EDITORIAL_META = [
  { label: "Role", value: "Lead Frontend & Full-Stack" },
  { label: "Base", value: "Islamabad · UTC+5" },
  { label: "Track Record", value: "15+ Shipped Builds" },
  { label: "Availability", value: "Remote Worldwide", live: true },
] as const;

const EDITORIAL_PILLARS = [
  {
    index: "01",
    title: "Frontend Craft",
    detail: "Next.js, React 19, TypeScript & token-strict design systems",
  },
  {
    index: "02",
    title: "Motion & Spatial 3D",
    detail: "GSAP ScrollTrigger, Three.js / R3F & interruptible 60fps flows",
  },
  {
    index: "03",
    title: "System Design",
    detail: "Realtime WebSockets, Web Workers, Supabase & 95+ Core Web Vitals",
  },
] as const;

function ScrollWord({
  item,
  progress,
  range,
  reducedMotion,
}: {
  item: FlattenedWord;
  progress: MotionValue<number>;
  range: [number, number];
  reducedMotion: boolean;
}) {
  const opacity = useTransform(progress, range, [0, 1], { clamp: true });

  return (
    <span
      title={item.note}
      className={cn(
        "group/word relative mr-[0.26em] inline-block cursor-default align-baseline transition-transform duration-200 hover:-translate-y-[1.5px]",
        item.highlight
          ? "font-display text-[1.11em] font-normal tracking-[-0.01em] italic"
          : ""
      )}
    >
      {/* Subtle Architectural Base Silhouette (before scroll reaches word) */}
      <span
        aria-hidden="true"
        className={cn(
          "select-none",
          item.highlight
            ? "text-editorial-accent-bright opacity-20 dark:opacity-25"
            : "text-editorial-text opacity-[0.16] dark:opacity-[0.18]"
        )}
      >
        {item.word}
      </span>

      {/* Scroll-Illuminated Foreground Word + Interactive Hover Shift */}
      <motion.span
        style={reducedMotion ? undefined : { opacity }}
        className={cn(
          "absolute inset-0 transition-colors duration-200",
          item.highlight
            ? "text-editorial-accent-bright group-hover/word:text-editorial-text"
            : "text-editorial-text group-hover/word:text-editorial-accent-bright"
        )}
      >
        {item.word}
      </motion.span>

      {/* Hairline Luxury Accent Rule on Hover */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover/word:scale-x-100",
          item.highlight
            ? "bg-editorial-accent-bright"
            : "bg-editorial-accent-bright/65"
        )}
      />
    </span>
  );
}

export interface AboutManifestoProps {
  /** Optional scroll container ref when Editorial runs inside the `/` fixed overlay. */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Pure typography-first, luxury minimalist "About Me" section rendered above
 * the Editorial Bento Grid. Features scroll-scrubbed word-by-word illumination,
 * Instrument Serif italic highlight phrases, and hover micro-interactions.
 */
export function AboutManifesto({ scrollContainerRef }: AboutManifestoProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll(
    scrollContainerRef
      ? {
          target: sectionRef,
          container: scrollContainerRef,
          offset: ["start 88%", "end 58%"],
        }
      : {
          target: sectionRef,
          offset: ["start 88%", "end 58%"],
        }
  );

  const total = FLATTENED_WORDS.length;

  return (
    <div
      ref={sectionRef}
      className="border-editorial-elevated mb-16 border-t pt-14 sm:mb-20 sm:pt-20 lg:mb-24 lg:pt-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Swiss Metadata Rail */}
        <aside className="flex flex-col justify-between gap-8 lg:col-span-3">
          <div className="space-y-3">
            <p className="text-editorial-text-500 font-mono text-[11px] tracking-[0.22em] uppercase">
              01 / About Me
            </p>
            <p className="text-editorial-text-600 max-w-xs text-sm leading-relaxed">
              Intentional craft where engineering rigor meets understated
              editorial restraint.
            </p>
          </div>

          <dl className="border-editorial-elevated divide-editorial-elevated divide-y border-y">
            {EDITORIAL_META.map((entry) => (
              <div
                key={entry.label}
                className="flex items-center justify-between gap-4 py-3 text-xs"
              >
                <dt className="text-editorial-text-500 font-mono uppercase">
                  {entry.label}
                </dt>
                <dd className="text-editorial-text inline-flex items-center gap-2 font-medium">
                  {"live" in entry && entry.live ? (
                    <span
                      className="relative flex h-2 w-2 shrink-0"
                      aria-hidden="true"
                    >
                      <span className="bg-terminal-green absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                      <span className="bg-terminal-green relative inline-flex h-2 w-2 rounded-full" />
                    </span>
                  ) : null}
                  <span>{entry.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </aside>

        {/* Right Primary Scroll-Scrubbed Typography Manifesto */}
        <div className="lg:col-span-9 lg:pl-4">
          <h2 className="sr-only">About Awais Latif</h2>
          <p className="font-sans text-[1.65rem] leading-[1.34] font-medium tracking-[-0.028em] sm:text-[2.2rem] sm:leading-[1.28] lg:text-[2.75rem] lg:leading-[1.24]">
            {FLATTENED_WORDS.map((item, idx) => {
              const start = (idx / total) * 0.82;
              const end = Math.min(1, start + 0.16);
              return (
                <ScrollWord
                  key={item.id}
                  item={item}
                  progress={scrollYProgress}
                  range={[start, end]}
                  reducedMotion={prefersReducedMotion}
                />
              );
            })}
          </p>

          {/* 3 Minimalist Typographic Pillars (Zero Illustrations) */}
          <div className="border-editorial-elevated mt-12 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-3 sm:gap-8">
            {EDITORIAL_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="group space-y-2 transition-colors"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-editorial-accent-bright font-mono text-[11px] font-medium">
                    {pillar.index}
                  </span>
                  <h3 className="text-editorial-text group-hover:text-editorial-accent-bright text-sm font-semibold tracking-tight transition-colors">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-editorial-text-600 text-xs leading-relaxed sm:text-[13px]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
