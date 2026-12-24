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

interface ManifestoSegment {
  text: string;
  phraseId?: string;
}

interface WordToken {
  word: string;
  index: number;
  phraseId?: string;
}

const SKILLS_MANIFESTO_SEGMENTS: readonly ManifestoSegment[] = [
  { text: "Every tool in my stack serves one standard \u2014 turning" },
  { text: "complex systems", phraseId: "systems" },
  { text: "into" },
  { text: "tactile, resilient interfaces", phraseId: "interfaces" },
  {
    text: "that feel effortless at 60fps. From React 19 and Next.js to",
  },
  { text: "WebGL physics", phraseId: "webgl" },
  { text: ", real-time sockets, and" },
  { text: "production databases", phraseId: "databases" },
  { text: ", craft and architecture move as one." },
];

const WORD_TOKENS: readonly WordToken[] = (() => {
  const tokens: WordToken[] = [];
  let cursor = 0;

  for (const segment of SKILLS_MANIFESTO_SEGMENTS) {
    const parts = segment.text.trim().split(/\s+/);
    for (const word of parts) {
      if ((word === "," || word === ".") && tokens.length > 0) {
        const prev = tokens[tokens.length - 1];
        tokens[tokens.length - 1] = {
          ...prev,
          word: `${prev.word}${word}`,
        };
        continue;
      }

      tokens.push({
        word,
        index: cursor,
        phraseId: segment.phraseId,
      });
      cursor += 1;
    }
  }

  return tokens;
})();

const TOTAL_WORDS = WORD_TOKENS.length;
const FULL_MANIFESTO_TEXT = WORD_TOKENS.map((t) => t.word).join(" ");

const SKILLS_META_ITEMS: readonly { label: string; value: string }[] = [
  {
    label: "Core Discipline",
    value: "React 19, Next.js & Strict TypeScript",
  },
  {
    label: "Motion & 3D",
    value: "GSAP, Motion Springs & Single-Canvas R3F",
  },
  {
    label: "Systems & Data",
    value: "Supabase RLS, WebSockets & Node.js APIs",
  },
];

function SkillsManifestoWord({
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
  const start = (token.index / TOTAL_WORDS) * 0.62;
  const end = Math.min(1, start + 0.24);

  const scrollOpacity = useTransform(progress, [start, end], [0.62, 1], {
    clamp: true,
  });

  const isHighlight = Boolean(token.phraseId);
  const isPhraseHovered =
    Boolean(token.phraseId) && hoveredPhrase === token.phraseId;

  const distance =
    hoveredIndex !== null ? Math.abs(token.index - hoveredIndex) : null;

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
      <m.span
        style={{ opacity: reducedMotion ? 1 : scrollOpacity }}
        className="inline-block"
      >
        {token.word}
      </m.span>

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

      {isHighlight ? (
        <span
          aria-hidden="true"
          className={cn(
            "bg-editorial-accent-bright pointer-events-none absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left rounded-full transition-transform duration-300 ease-out",
            isPhraseHovered ? "scale-x-100" : "scale-x-0"
          )}
        />
      ) : null}
    </span>
  );
}

/**
 * Luxury Swiss `AboutManifesto`-style typographic hero for `/skills`:
 * - Asymmetric `lg:col-span-3` quiet heading + `lg:col-span-9` oversized display statement
 * - Continuous scroll-scrubbed word illumination + cursor proximity spotlight + italic Petrol sweeps
 * - Segmented 3-column horizontal-rule capability ledger beneath
 */
export function SkillsManifesto() {
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredPhrase, setHoveredPhrase] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 92%", "end 62%"],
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
    <section className="editorial-c-space pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Quiet Restrained Label */}
        <div className="lg:col-span-3 lg:pt-3.5">
          <h1 className="text-editorial-text-500 text-xs font-medium tracking-[0.22em] uppercase">
            Skills
          </h1>
        </div>

        {/* Right: Oversized Luxury Statement + Segmented 3-Column Rule Strip */}
        <div className="lg:col-span-9">
          <p
            ref={manifestoRef}
            onPointerLeave={() => handleHoverWord(null, undefined)}
            className="text-editorial-text max-w-[49rem] font-sans text-2xl leading-[1.36] font-normal tracking-[-0.025em] sm:text-3xl sm:leading-[1.32] md:text-4xl lg:text-[2.6rem] lg:leading-[1.28]"
          >
            <span className="sr-only">{FULL_MANIFESTO_TEXT}</span>
            <span aria-hidden="true">
              {WORD_TOKENS.map((token, idx) => (
                <React.Fragment key={`${token.word}-${token.index}`}>
                  <SkillsManifestoWord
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

          <dl className="mt-14 grid grid-cols-1 gap-8 sm:mt-16 sm:grid-cols-3 sm:gap-10">
            {SKILLS_META_ITEMS.map((item) => (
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

          <div className="mt-10 sm:mt-12">
            <a
              href="#skill-domains"
              className="group text-editorial-text hover:text-editorial-accent-bright inline-flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <span>Explore core skills</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-y-0.5"
              >
                &darr;
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
