"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import {
  m,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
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
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGRectElement>(null);
  const inViewRef = useRef(false);
  const totalLengthRef = useRef(0);
  const x = useMotionValue<number>(0);
  const y = useMotionValue<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const svg = svgRef.current;
    const rect = pathRef.current;
    if (!svg || !rect) return;

    const measure = () => {
      try {
        totalLengthRef.current = rect.getTotalLength();
      } catch {
        totalLengthRef.current = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries.some((entry) => entry.isIntersecting);
              inViewRef.current = visible;
              if (visible && totalLengthRef.current === 0) {
                measure();
              }
            },
            { rootMargin: "120px 0px" }
          )
        : null;

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (inViewRef.current) {
              measure();
            } else {
              totalLengthRef.current = 0;
            }
          })
        : null;

    io?.observe(svg);
    ro?.observe(svg);

    return () => {
      io?.disconnect();
      ro?.disconnect();
    };
  }, []);

  useAnimationFrame((time) => {
    if (prefersReducedMotion || !inViewRef.current || document.hidden) return;
    const rect = pathRef.current;
    const length = totalLengthRef.current;
    if (!rect || length <= 0) return;

    const distance = ((time * length) / duration) % length;
    const point = rect.getPointAtLength(distance);
    x.set(point.x);
    y.set(point.y);
  });

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      <svg
        ref={svgRef}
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
        <m.div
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
        </m.div>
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
 * Viewport-aware MovingBorderCard powered by `motion/react` `LazyMotion` (`m.div`)
 * with cached SVG path length and `IntersectionObserver` offscreen pause (0% idle CPU).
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
