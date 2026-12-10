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
import type { EditorialClientReview } from "@/features/editorial/data/editorial-data";

export interface FogReviewPocketProps {
  reviews: readonly EditorialClientReview[];
  activeId: number | null;
  pinnedId: number | null;
  onHoverCard: (id: number | null) => void;
  onTogglePin: (id: number) => void;
}

interface RestingSlot {
  xPx: number;
  yPx: number;
  rotate: number;
}

/**
 * Cleanly separated quadrant coordinates inside the open right pocket so all 4
 * resting stone cards remain legible and distinct without colliding.
 */
const RESTING_SLOTS: readonly RestingSlot[] = [
  { xPx: -152, yPx: -124, rotate: -4 },
  { xPx: 152, yPx: -112, rotate: 3.5 },
  { xPx: -146, yPx: 122, rotate: 3 },
  { xPx: 150, yPx: 118, rotate: -3.5 },
];

const SPRING_BOUNCE = {
  type: "spring" as const,
  stiffness: 250,
  damping: 22,
  mass: 0.9,
};

const SPRING_SETTLE = {
  type: "spring" as const,
  stiffness: 200,
  damping: 26,
  mass: 0.9,
};

const CLAMPED_EASE = {
  duration: 0.28,
  ease: "easeOut" as const,
};

/**
 * Open right-side recessed stage hosting 4 matte honed-stone review cards in
 * soft studio mist. Hovering/tapping springs the chosen card to the center
 * illuminated in honed Carrara marble (zero neon glows, clamped blur transition
 * preventing negative CSS filter values).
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

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const bubbleX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.45 });
  const bubbleY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.45 });

  const tiltRotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const tiltRotateX = useSpring(useTransform(normY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const magPullX = useSpring(useTransform(normX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 170,
    damping: 24,
  });
  const magPullY = useSpring(useTransform(normY, [-0.5, 0.5], [-7, 7]), {
    stiffness: 170,
    damping: 24,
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
      className="relative z-30 flex min-h-[500px] w-full flex-col items-center justify-center px-4 py-12 sm:px-8 lg:ml-auto lg:min-h-[720px] lg:w-[62%] lg:px-10 lg:py-16"
      style={{ perspective: 1200 }}
    >
      {/* Subtle Optical Glass Bubble Cursor Halo (Studio Specular, Zero Neon) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="editorial-bubble-lens pointer-events-none absolute top-0 left-0 z-[35] hidden rounded-full backdrop-blur-[1.5px] lg:block"
          style={{
            x: bubbleX,
            y: bubbleY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            width: effectiveActiveId !== null ? 96 : 56,
            height: effectiveActiveId !== null ? 96 : 56,
            opacity: pointerInside
              ? effectiveActiveId !== null
                ? 0.85
                : 0.55
              : 0,
            scale: pointerInside ? 1 : 0.65,
          }}
          transition={{
            width: SPRING_SETTLE,
            height: SPRING_SETTLE,
            scale: SPRING_SETTLE,
            opacity: CLAMPED_EASE,
          }}
        />
      )}

      {/* Desktop Open-Pocket Spatial Stage (4 Separated Quadrants -> Center Focal Card) */}
      <div className="relative hidden h-[520px] w-full max-w-[680px] items-center justify-center lg:flex">
        {reviews.map((item, idx) => {
          const slot = RESTING_SLOTS[idx % RESTING_SLOTS.length];
          const isActive = effectiveActiveId === item.id;
          const isAnyActive = effectiveActiveId !== null;
          const isPinned = pinnedId === item.id;

          return (
            <motion.div
              key={item.id}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                zIndex: isActive ? 40 : 12 + idx,
                transformStyle: "preserve-3d",
              }}
              animate={
                isActive
                  ? {
                      x: 0,
                      y: 0,
                      rotate: 0,
                      scale: 1,
                      width: 410,
                      opacity: 1,
                      filter: "blur(0px)",
                    }
                  : {
                      x: slot.xPx,
                      y: slot.yPx,
                      rotate: prefersReducedMotion ? 0 : slot.rotate,
                      scale: isAnyActive ? 0.92 : 1,
                      width: 252,
                      opacity: isAnyActive ? 0.24 : 0.66,
                      filter: isAnyActive ? "blur(2.5px)" : "blur(1px)",
                    }
              }
              transition={{
                x: isActive ? SPRING_BOUNCE : SPRING_SETTLE,
                y: isActive ? SPRING_BOUNCE : SPRING_SETTLE,
                rotate: isActive ? SPRING_BOUNCE : SPRING_SETTLE,
                scale: isActive ? SPRING_BOUNCE : SPRING_SETTLE,
                width: isActive ? SPRING_BOUNCE : SPRING_SETTLE,
                filter: CLAMPED_EASE,
                opacity: CLAMPED_EASE,
              }}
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
                className={`focus-visible:outline-ring relative w-full cursor-pointer overflow-hidden rounded-2xl border text-left transition-colors duration-300 focus-visible:outline-2 ${
                  isActive
                    ? "editorial-review-card-lit border-editorial-text/40 p-7"
                    : "editorial-review-card-mist border-editorial-text/10 hover:border-editorial-text/25 p-4"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Image
                        key={starIdx}
                        src="/editorial/assets/star.png"
                        alt=""
                        width={13}
                        height={13}
                        className={`h-3.5 w-3.5 ${
                          isActive ? "opacity-90" : "opacity-55"
                        }`}
                      />
                    ))}
                  </div>
                  {isPinned && (
                    <span className="text-editorial-ink-muted font-mono text-[10px] tracking-widest uppercase">
                      Pinned
                    </span>
                  )}
                </div>

                <p
                  className={`leading-relaxed ${
                    isActive
                      ? "text-editorial-ink text-[15px] font-normal"
                      : "text-editorial-text-600 line-clamp-2 text-xs font-light"
                  }`}
                >
                  &ldquo;{item.review}&rdquo;
                </p>

                <div
                  className={`mt-4 flex items-center gap-3 border-t pt-3.5 ${
                    isActive
                      ? "border-editorial-ink/10"
                      : "border-editorial-text/10"
                  }`}
                >
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={isActive ? 40 : 32}
                    height={isActive ? 40 : 32}
                    className={`rounded-full object-cover ${
                      isActive ? "h-10 w-10" : "h-8 w-8 opacity-80"
                    }`}
                  />
                  <div className="min-w-0">
                    <p
                      className={`truncate font-semibold ${
                        isActive
                          ? "text-editorial-ink text-sm"
                          : "text-editorial-text-800 text-xs"
                      }`}
                    >
                      {item.name}
                    </p>
                    <p
                      className={`truncate ${
                        isActive
                          ? "text-editorial-ink-muted text-xs"
                          : "text-editorial-text-500 text-[11px]"
                      }`}
                    >
                      {item.position}
                    </p>
                  </div>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Clean Mobile Stack (< lg): Tap any stone card to illuminate in Carrara marble */}
      <div className="relative z-30 grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
        {reviews.map((item) => {
          const isActive = effectiveActiveId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTogglePin(item.id)}
              aria-pressed={isActive}
              className={`focus-visible:outline-ring w-full cursor-pointer rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-2 ${
                isActive
                  ? "editorial-review-card-lit border-editorial-text/40"
                  : "editorial-review-card-mist border-editorial-text/10"
              }`}
            >
              <p
                className={`text-sm leading-relaxed ${
                  isActive
                    ? "text-editorial-ink font-normal"
                    : "text-editorial-text-600 line-clamp-3 font-light"
                }`}
              >
                &ldquo;{item.review}&rdquo;
              </p>
              <div
                className={`mt-4 flex items-center gap-3 border-t pt-3 ${
                  isActive
                    ? "border-editorial-ink/10"
                    : "border-editorial-text/10"
                }`}
              >
                <Image
                  src={item.img}
                  alt={item.name}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p
                    className={`truncate text-xs font-semibold ${
                      isActive
                        ? "text-editorial-ink"
                        : "text-editorial-text-800"
                    }`}
                  >
                    {item.name}
                  </p>
                  <p
                    className={`truncate text-[11px] ${
                      isActive
                        ? "text-editorial-ink-muted"
                        : "text-editorial-text-500"
                    }`}
                  >
                    {item.position}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
