"use client";

import * as React from "react";
import { useRef, useState } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface AboutManifestoProps {
  /** Optional scroll container ref when Editorial is mounted inside the `/` fixed overlay. */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

interface ManifestoSegment {
  text: string;
  phraseId?: string;
}

interface WordToken {
  word: string;
  index: number;
  phraseId?: string;
  isPhraseStart?: boolean;
  isPhraseEnd?: boolean;
}

const MANIFESTO_SEGMENTS: readonly ManifestoSegment[] = [
  { text: "I\u2019m Awais \u2014 a Lead Frontend Engineer crafting" },
  { text: "flagship web interfaces", phraseId: "interfaces" },
  { text: "and" },
  { text: "scalable systems", phraseId: "systems" },
  {
    text: "for ambitious teams worldwide. Across 15+ shipped products, I blend",
  },
  { text: "editorial precision", phraseId: "precision" },
  {
    text: ", fluid 60fps motion, and full-stack architecture into experiences built to",
  },
  { text: "convert and endure", phraseId: "endure" },
  { text: "." },
];

const WORD_TOKENS: readonly WordToken[] = (() => {
  const tokens: WordToken[] = [];
  let cursor = 0;

  for (const segment of MANIFESTO_SEGMENTS) {
    const parts = segment.text.trim().split(/\s+/);
    parts.forEach((word, partIdx) => {
      // Attach standalone leading punctuation (e.g. "," or ".") to previous word cleanly
      if ((word === "," || word === ".") && tokens.length > 0) {
        const prev = tokens[tokens.length - 1];
        tokens[tokens.length - 1] = {
          ...prev,
          word: `${prev.word}${word}`,
        };
        return;
      }

      tokens.push({
        word,
        index: cursor,
        phraseId: segment.phraseId,
        isPhraseStart: Boolean(segment.phraseId && partIdx === 0),
        isPhraseEnd: Boolean(segment.phraseId && partIdx === parts.length - 1),
      });
      cursor += 1;
    });
  }

  return tokens;
})();

const TOTAL_WORDS = WORD_TOKENS.length;
const FULL_MANIFESTO_TEXT = WORD_TOKENS.map((t) => t.word).join(" ");

const ABOUT_META_ITEMS: readonly { label: string; value: string }[] = [
  {
    label: "Currently",
    value: "Lead Frontend Engineer, Nexar Solutions",
  },
  {
    label: "Previously",
    value: "Independent Full-Stack & UI Engineer",
  },
  {
    label: "Based in",
    value: "Islamabad, working worldwide",
  },
];

function ManifestoWord({
  token,
  progress,
  reducedMotion,
  hoveredIndex,
  hoveredPhrase,
  onHoverWord,
}: {
  token: WordToken;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  hoveredIndex: number | null;
  hoveredPhrase: string | null;
  onHoverWord: (index: number | null, phraseId?: string) => void;
}) {
  const start = (token.index / TOTAL_WORDS) * 0.78;
  const end = Math.min(1, start + 0.22);

  const scrollOpacity = useTransform(progress, [start, end], [0.62, 1], {
    clamp: true,
  });

  const isHighlight = Boolean(token.phraseId);
  const isPhraseHovered =
    Boolean(token.phraseId) && hoveredPhrase === token.phraseId;

  const distance =
    hoveredIndex !== null ? Math.abs(token.index - hoveredIndex) : null;

  // Pure CSS GPU proximity overlay opacity so MotionValue scroll scrub never flickers
  const hoverOverlayClass =
    isPhraseHovered || distance === 0
      ? "opacity-100"
      : distance === 1
        ? "opacity-75"
        : distance === 2
          ? "opacity-40"
          : "opacity-0";

  return (
    <span
      onPointerEnter={() => onHoverWord(token.index, token.phraseId)}
      onPointerLeave={() => onHoverWord(null, undefined)}
      className={cn(
        "relative inline-block cursor-default",
        isHighlight &&
          "font-display text-editorial-accent-bright text-[1.12em] font-normal tracking-[-0.01em] italic"
      )}
    >
      {/* Layer 1: Continuous scroll-scrubbed word-by-word ink reveal */}
      <m.span
        style={{ opacity: reducedMotion ? 1 : scrollOpacity }}
        className="inline-block"
      >
        {token.word}
      </m.span>

      {/* Layer 2: Smooth cursor proximity spotlight + highlight ink shift */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out select-none",
          isHighlight
            ? isPhraseHovered
              ? "text-editorial-text"
              : "text-editorial-accent-bright"
            : distance === 0
              ? "text-editorial-accent-bright"
              : "text-editorial-text",
          hoverOverlayClass
        )}
      >
        {token.word}
      </span>

      {/* Tactile Hairline Underline Sweep on Highlight Phrase Hover */}
      {isHighlight && (
        <span
          aria-hidden="true"
          className={cn(
            "bg-editorial-accent-bright pointer-events-none absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left rounded-full transition-transform duration-300 ease-out",
            isPhraseHovered ? "scale-x-100" : "scale-x-0"
          )}
        />
      )}
    </span>
  );
}

/**
 * Extreme minimalist luxury `About` manifesto section:
 * - Zero boxes, zero badges, zero borders — purely asymmetric Swiss placement
 *   and typography (`lg:col-span-3` quiet heading + `lg:col-span-9` oversized statement)
 * - Combines scroll-scrubbed word-by-word ink reveal with cursor proximity spotlight
 *   illumination and italic `Instrument Serif` highlight phrase hover sweeps.
 */
export function AboutManifesto({ scrollContainerRef }: AboutManifestoProps) {
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredPhrase, setHoveredPhrase] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    ...(scrollContainerRef ? { container: scrollContainerRef } : {}),
    offset: ["start 85%", "end 52%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  const handleHoverWord = (index: number | null, phraseId?: string) => {
    setHoveredIndex(index);
    setHoveredPhrase(phraseId ?? null);
  };

  return (
    <div className="pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-28 lg:pb-36">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Quiet, Restrained Editorial Heading (Zero Box / Zero Badge) */}
        <div className="lg:col-span-3 lg:pt-3.5">
          <h2 className="text-editorial-text-500 text-xs font-medium tracking-[0.22em] uppercase">
            About
          </h2>
        </div>

        {/* Right: Oversized Luxury Manifesto + Segmented 3-Column Hairline Meta Strip */}
        <div className="lg:col-span-9">
          <p
            ref={manifestoRef}
            onPointerLeave={() => handleHoverWord(null, undefined)}
            className="text-editorial-text max-w-[34ch] font-sans text-2xl leading-[1.36] font-normal tracking-[-0.025em] sm:text-3xl sm:leading-[1.32] md:text-4xl lg:text-[2.6rem] lg:leading-[1.28]"
          >
            <span className="sr-only">{FULL_MANIFESTO_TEXT}</span>
            <span aria-hidden="true">
              {WORD_TOKENS.map((token, idx) => (
                <React.Fragment key={`${token.word}-${token.index}`}>
                  <ManifestoWord
                    token={token}
                    progress={smoothProgress}
                    reducedMotion={prefersReducedMotion}
                    hoveredIndex={hoveredIndex}
                    hoveredPhrase={hoveredPhrase}
                    onHoverWord={handleHoverWord}
                  />
                  {idx < WORD_TOKENS.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </span>
          </p>

          {/* Segmented Horizontal Rules + 3-Column Metadata Strip */}
          <dl className="mt-14 grid grid-cols-1 gap-8 sm:mt-16 sm:grid-cols-3 sm:gap-10">
            {ABOUT_META_ITEMS.map((item) => (
              <div
                key={item.label}
                className="border-editorial-elevated border-t pt-4 sm:pt-5"
              >
                <dt className="text-editorial-text-500 text-xs font-normal tracking-wide">
                  {item.label}
                </dt>
                <dd className="text-editorial-text mt-2 text-sm leading-relaxed sm:text-[15px]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Quiet Editorial Anchor Link */}
          <div className="mt-10 sm:mt-12">
            <a
              href="#work"
              className="group text-editorial-text hover:text-editorial-accent-bright inline-flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <span>More about me</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
