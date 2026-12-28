"use client";

import * as React from "react";
import { useRef, useState, useSyncExternalStore } from "react";
import { getImageProps } from "next/image";
import { useTheme } from "next-themes";
import {
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

/**
 * Single-fetch Dark/Light studio portrait using `<picture>` + Next.js `getImageProps`
 * so only the active theme image downloads lazily and swaps seamlessly on theme toggle.
 */
function ThemeAwarePortrait() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  const alt =
    "Awais Latif — Lead Frontend Engineer & Full Stack Developer studio portrait";
  const sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 380px, 42vw";
  const common = {
    alt,
    width: SITE_CONFIG.primaryPortraitWidth,
    height: SITE_CONFIG.primaryPortraitHeight,
    sizes,
  };

  const { props: darkOptimized } = getImageProps({
    ...common,
    src: SITE_CONFIG.primaryPortraitWebp,
  });
  const { props: lightOptimized } = getImageProps({
    ...common,
    src: SITE_CONFIG.primaryPortraitLightWebp,
  });
  const activeSource = mounted
    ? isLight
      ? lightOptimized
      : darkOptimized
    : darkOptimized;

  return (
    <picture className="absolute inset-0 block h-full w-full">
      <source srcSet={activeSource.srcSet} sizes={sizes} />
      <img
        src={SITE_CONFIG.primaryPortraitJpg}
        width={SITE_CONFIG.primaryPortraitWidth}
        height={SITE_CONFIG.primaryPortraitHeight}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    </picture>
  );
}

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
  { text: "I\u2019m Awais \u2014 a Lead Frontend Engineer and" },
  { text: "AI-assisted full-stack", phraseId: "fullstack" },
  { text: "builder uniting" },
  { text: "UI/UX design craft", phraseId: "uiux" },
  { text: "with" },
  { text: "scalable system design", phraseId: "systems" },
  {
    text: ". Across 15+ shipped products, I engineer 60fps motion, resilient APIs, and",
  },
  { text: "95+ performance", phraseId: "performance" },
  { text: "web platforms built to convert." },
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

const ABOUT_META_ITEMS: readonly { label: string; value: string }[] = [
  {
    label: "Currently",
    value: "Independent Full-Stack AI & Frontend Architect",
  },
  {
    label: "Previously",
    value: "Lead Frontend Engineer, Nexar Solutions (Sep 2025 \u2013 Dec 2026)",
  },
  {
    label: "Based in",
    value: "Islamabad / Rawalpindi, working worldwide",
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
  const isOverlayVisible =
    isPhraseHovered || (distance !== null && distance <= 2);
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

      {/* Layer 2: Smooth cursor proximity spotlight + highlight ink shift (mounted only on hover) */}
      {isOverlayVisible ? (
        <span
          aria-hidden="true"
          data-nosnippet=""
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
      ) : null}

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
 * - Asymmetric 12-column editorial spread pairing the theme-aware monochrome
 *   studio portrait (`lg:col-span-5`) flush alongside the kinetic typographic
 *   manifesto and segmented 3-column metadata strip (`lg:col-span-7`).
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
    <div className="pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
      <h2 className="text-editorial-text-500 mb-8 text-xs font-medium tracking-[0.22em] uppercase sm:mb-10">
        About
      </h2>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12 xl:gap-14">
        {/* Left: Theme-Aware Editorial Studio Portrait (Dark & Light variants) */}
        <div className="lg:col-span-5">
          <div className="border-editorial-elevated bg-editorial-stage relative mx-auto aspect-[6/7] w-full max-w-[380px] overflow-hidden rounded-2xl border lg:mx-0 lg:max-w-none">
            <ThemeAwarePortrait />
          </div>
        </div>

        {/* Right: Oversized Luxury Manifesto + Segmented 3-Column Hairline Meta Strip */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <p
            ref={manifestoRef}
            onPointerLeave={() => handleHoverWord(null, undefined)}
            className="text-editorial-text max-w-[30ch] font-sans text-2xl leading-[1.34] font-normal tracking-[-0.025em] sm:text-3xl sm:leading-[1.3] md:text-[2.1rem] lg:text-[2.15rem] lg:leading-[1.27] xl:text-[2.45rem] xl:leading-[1.25]"
          >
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
          </p>

          <div className="mt-12 sm:mt-14 lg:mt-10">
            {/* Segmented Horizontal Rules + 3-Column Metadata Strip */}
            <dl className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-7">
              {ABOUT_META_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="border-editorial-elevated border-t pt-4 sm:pt-5"
                >
                  <dt className="text-editorial-text-500 text-xs font-normal tracking-wide">
                    {item.label}
                  </dt>
                  <dd className="text-editorial-text mt-2 text-sm leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Quiet Editorial Anchor Link */}
            <div className="mt-9 sm:mt-10">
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
    </div>
  );
}
