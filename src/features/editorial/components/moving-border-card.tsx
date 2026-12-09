"use client";

import * as React from "react";
import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

interface MovingBorderPathProps {
  duration: number;
  rx: string;
  ry: string;
  children: React.ReactNode;
}

function MovingBorderPath({
  duration,
  rx,
  ry,
  children,
}: MovingBorderPathProps) {
  const pathRef = useRef<SVGRectElement>(null);
  const progress = useMotionValue<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useAnimationFrame((time) => {
    if (prefersReducedMotion) return;
    const length = pathRef.current?.getTotalLength();
    if (length && length > 0) {
      const pxPerMillisecond = length / duration;
      progress.set((time * pxPerMillisecond) % length);
    }
  });

  const x = useTransform(progress, (val) => {
    const el = pathRef.current;
    if (!el) return 0;
    const total = el.getTotalLength();
    if (!total) return 0;
    return el.getPointAtLength(val % total).x;
  });

  const y = useTransform(progress, (val) => {
    const el = pathRef.current;
    if (!el) return 0;
    const total = el.getTotalLength();
    if (!total) return 0;
    return el.getPointAtLength(val % total).y;
  });

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="pointer-events-none absolute h-full w-full"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <rect
          fill="none"
          width="100%"
          height="100%"
          rx={rx}
          ry={ry}
          ref={pathRef}
        />
      </svg>
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            display: "inline-block",
            transform,
          }}
        >
          {children}
        </motion.div>
      )}
    </>
  );
}

export interface MovingBorderCardProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  duration?: number;
  containerClassName?: string;
  borderClassName?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Obsidian Dark port of `portfolio-main/MovingBorders.tsx` powered by
 * `motion/react` with deterministic animation duration and reduced-motion guard.
 */
export function MovingBorderCard({
  duration = 14000,
  containerClassName,
  borderClassName,
  className,
  children,
  type = "button",
  ...buttonProps
}: MovingBorderCardProps) {
  return (
    <button
      type={type}
      className={cn(
        "focus-visible:outline-ring relative w-full cursor-pointer overflow-hidden rounded-[1.75rem] bg-transparent p-[1px] text-left transition-transform duration-200 focus-visible:outline-2 active:scale-[0.99]",
        containerClassName
      )}
      {...buttonProps}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[1.68rem]"
      >
        <MovingBorderPath duration={duration} rx="24%" ry="24%">
          <div
            className={cn(
              "editorial-moving-glow h-24 w-24 opacity-85",
              borderClassName
            )}
          />
        </MovingBorderPath>
      </div>

      <div
        className={cn(
          "editorial-card-surface border-editorial-elevated text-editorial-text relative flex h-full w-full items-center rounded-[1.68rem] border backdrop-blur-xl",
          className
        )}
      >
        {children}
      </div>
    </button>
  );
}
