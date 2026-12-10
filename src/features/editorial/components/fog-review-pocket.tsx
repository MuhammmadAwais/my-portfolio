"use client";

import * as React from "react";
import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Pin, Sparkles } from "lucide-react";
import type { EditorialClientReview } from "@/features/editorial/data/editorial-data";

export interface FogReviewPocketProps {
  reviews: readonly EditorialClientReview[];
  activeId: number | null;
  pinnedId: number | null;
  onHoverCard: (id: number | null) => void;
  onTogglePin: (id: number) => void;
}

interface RestingSlot {
  xPct: number;
  yPct: number;
  rotate: number;
}

/**
 * 4 staggered resting quadrants inside the open recessed right pocket so cards
 * peek organically through the atmospheric fog without colliding.
 */
const RESTING_SLOTS: readonly RestingSlot[] = [
  { xPct: -24, yPct: -24, rotate: -5.5 },
  { xPct: 24, yPct: -20, rotate: 4.5 },
  { xPct: -21, yPct: 24, rotate: 4 },
  { xPct: 23, yPct: 22, rotate: -4.5 },
];

const SPRING_BOUNCE = {
  type: "spring" as const,
  stiffness: 260,
  damping: 20,
  mass: 0.9,
};

const SPRING_SETTLE = {
  type: "spring" as const,
  stiffness: 210,
  damping: 26,
  mass: 0.9,
};

/**
 * Recessed Right Open Pocket hosting 4 foggy review cards that bounce up,
 * illuminate, and glide to the pocket center on hover/tap with a spring-tracked
 * magnetic Liquid-Glass bubble halo & subtle 3D tilt.
 */
export function FogReviewPocket({
  reviews,
  activeId,
  pinnedId,
  onHoverCard,
  onTogglePin,
}: FogReviewPocketProps) {
  const pocketRef = useRef<HTMLDivElement>(null);
  const [pointerInside, setPointerInside] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Pointer coordinates relative to pocket box (zero React re-renders per frame)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const bubbleX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.45 });
  const bubbleY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.45 });

  // Magnetic 3D tilt & gentle pull applied to the active centered card
  const tiltRotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 20,
  });
  const tiltRotateX = useSpring(useTransform(normY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 20,
  });
  const magPullX = useSpring(useTransform(normX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 170,
    damping: 22,
  });
  const magPullY = useSpring(useTransform(normY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 170,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = pocketRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rawX.set(x);
    rawY.set(y);
    normX.set(x / Math.max(1, rect.width) - 0.5);
    normY.set(y / Math.max(1, rect.height) - 0.5);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    setPointerInside(true);
    handlePointerMove(e);
  };

  const handlePointerLeave = () => {
    setPointerInside(false);
    normX.set(0);
    normY.set(0);
    onHoverCard(null);
  };

  const effectiveActiveId = pinnedId ?? activeId;

  return (
    <div
      ref={pocketRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-30 flex min-h-[500px] w-full flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-8 lg:ml-auto lg:min-h-[760px] lg:w-[60%] lg:px-10 lg:py-16"
      style={{ perspective: 1200 }}
    >
      {/* Layer 1: Recessed Depth Shadow + Drifting Volumetric Fog Plumes */}
      <div
        aria-hidden="true"
        className="editorial-fog-recess pointer-events-none absolute inset-0 z-[1]"
      />
      <div
        aria-hidden="true"
        className="editorial-fog-plume-a animate-editorial-fog-a pointer-events-none absolute -inset-10 z-[2] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="editorial-fog-plume-b animate-editorial-fog-b pointer-events-none absolute -inset-10 z-[3] blur-3xl"
      />

      {/* Layer 2: Magnetic Liquid-Glass Bubble Cursor Halo (Desktop Pointer) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="editorial-bubble-lens pointer-events-none absolute top-0 left-0 z-[35] hidden rounded-full backdrop-blur-[2px] lg:block"
          style={{
            x: bubbleX,
            y: bubbleY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            width: effectiveActiveId !== null ? 116 : 64,
            height: effectiveActiveId !== null ? 116 : 64,
            opacity: pointerInside
              ? effectiveActiveId !== null
                ? 0.92
                : 0.65
              : 0,
            scale: pointerInside ? 1 : 0.6,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
        />
      )}

      {/* Layer 3: Interactive Foggy Card Stage */}
      <div className="relative flex h-[430px] w-full max-w-[660px] items-center justify-center sm:h-[480px] lg:h-[560px]">
        {/* Foreground Mist Veil — resting cards (z-12) sit BEHIND this veil; active card (z-40) leaps ABOVE it */}
        <div
          aria-hidden="true"
          className="editorial-fog-veil pointer-events-none absolute -inset-6 z-[18]"
        />

        {reviews.map((item, idx) => {
          const slot = RESTING_SLOTS[idx % RESTING_SLOTS.length];
          const isActive = effectiveActiveId === item.id;
          const isAnyActive = effectiveActiveId !== null;
          const isPinned = pinnedId === item.id;

          return (
            <motion.div
              key={item.id}
              className="absolute top-1/2 left-1/2 w-[84%] max-w-[330px] -translate-x-1/2 -translate-y-1/2 sm:w-[74%] sm:max-w-[390px]"
              style={{
                zIndex: isActive ? 40 : 12 + idx,
                transformStyle: "preserve-3d",
              }}
              animate={
                isActive
                  ? {
                      x: "0%",
                      y: "0%",
                      rotate: 0,
                      scale: prefersReducedMotion ? 1.02 : 1.06,
                      opacity: 1,
                      filter: "blur(0px)",
                    }
                  : {
                      x: `${slot.xPct}%`,
                      y: `${slot.yPct}%`,
                      rotate: prefersReducedMotion ? 0 : slot.rotate,
                      scale: isAnyActive ? 0.82 : 0.88,
                      opacity: isAnyActive ? 0.22 : 0.56,
                      filter: isAnyActive ? "blur(3.5px)" : "blur(1.8px)",
                    }
              }
              transition={isActive ? SPRING_BOUNCE : SPRING_SETTLE}
            >
              <motion.button
                type="button"
                onPointerEnter={() => onHoverCard(item.id)}
                onFocus={() => onHoverCard(item.id)}
                onClick={() => onTogglePin(item.id)}
                aria-pressed={isPinned}
                style={
                  isActive && !prefersReducedMotion
                    ? {
                        rotateX: tiltRotateX,
                        rotateY: tiltRotateY,
                        x: magPullX,
                        y: magPullY,
                      }
                    : undefined
                }
                className={`focus-visible:outline-ring group relative w-full cursor-pointer overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300 focus-visible:outline-2 sm:p-7 ${
                  isActive
                    ? "editorial-review-card-lit border-os-accent/55"
                    : "editorial-review-card-mist border-editorial-elevated/80 hover:border-os-accent/40"
                }`}
              >
                {/* Top Specular Rim Glow when Illuminated */}
                <div
                  aria-hidden="true"
                  className={`from-os-accent/0 via-os-accent to-os-accent/0 pointer-events-none absolute top-0 right-6 left-6 h-px bg-gradient-to-r transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Star Row & Pin Status */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Image
                        key={starIdx}
                        src="/editorial/assets/star.png"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4"
                      />
                    ))}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase transition-opacity duration-200 ${
                      isPinned
                        ? "border-os-accent/50 bg-os-accent/20 text-os-accent opacity-100"
                        : isActive
                          ? "border-editorial-muted bg-editorial-elevated/70 text-editorial-text-600 opacity-100"
                          : "opacity-0"
                    }`}
                  >
                    {isPinned ? (
                      <>
                        <Pin className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>Pinned</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>Click to pin</span>
                      </>
                    )}
                  </span>
                </div>

                {/* Quote Body */}
                <p
                  className={`text-sm leading-relaxed transition-colors duration-300 sm:text-base ${
                    isActive
                      ? "text-editorial-text font-normal"
                      : "text-editorial-text-600 line-clamp-3 font-light"
                  }`}
                >
                  &ldquo;{item.review}&rdquo;
                </p>

                {/* Reviewer Identity */}
                <div className="border-editorial-elevated/80 mt-5 flex items-center gap-3 border-t pt-4">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={44}
                    height={44}
                    className={`h-11 w-11 rounded-full object-cover ring-2 transition-all ${
                      isActive ? "ring-os-accent/70" : "ring-editorial-elevated"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-editorial-text truncate text-sm font-semibold sm:text-base">
                      {item.name}
                    </p>
                    <p className="text-editorial-text-500 truncate text-xs sm:text-sm">
                      {item.position}
                    </p>
                  </div>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Compact Touch / Keyboard Reviewer Pills (Always reachable on Mobile & Desktop) */}
      <div className="relative z-30 mt-2 flex flex-wrap items-center justify-center gap-2">
        {reviews.map((item) => {
          const isSelected = effectiveActiveId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => onHoverCard(item.id)}
              onClick={() => onTogglePin(item.id)}
              className={`focus-visible:outline-ring inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 ${
                isSelected
                  ? "border-os-accent bg-os-accent/18 text-editorial-text shadow-lg"
                  : "border-editorial-elevated bg-editorial-surface/80 text-editorial-text-600 hover:border-editorial-muted hover:text-editorial-text"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  isSelected ? "bg-os-accent" : "bg-editorial-text-500"
                }`}
              />
              <span>{item.name.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
