"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import type { EditorialClientReview } from "@/features/editorial/data/editorial-data";

const emptySubscribe = () => () => {};

export interface FogReviewPocketProps {
  reviews: readonly EditorialClientReview[];
}

function ReviewMarqueeCard({ item }: { item: EditorialClientReview }) {
  return (
    <article className="editorial-review-card border-editorial-text/10 flex flex-col justify-between rounded-2xl border p-5 !shadow-none sm:p-6">
      <div>
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Image
                key={starIdx}
                src="/editorial/assets/star.png"
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 opacity-90"
              />
            ))}
          </div>
          <Quote
            className="text-editorial-text-500/35 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
        </div>

        <p className="text-editorial-text-800 text-sm leading-relaxed font-normal">
          &ldquo;{item.review}&rdquo;
        </p>
      </div>

      <div className="border-editorial-text/10 mt-5 flex items-center gap-3 border-t pt-4">
        <Image
          src={item.img}
          alt={item.name}
          width={40}
          height={40}
          className="border-editorial-text/15 h-10 w-10 shrink-0 rounded-full border object-cover"
        />
        <div className="min-w-0">
          <p className="text-editorial-text truncate text-sm font-semibold">
            {item.name}
          </p>
          <p className="text-editorial-text-500 truncate text-xs">
            {item.position}
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * GPU-composited infinite vertical marquee column:
 * Uses Web Animations API (`Element.prototype.animate`) on `transform: translate3d`
 * alongside CSS keyframes so both columns glide continuously up & down immediately
 * on mount regardless of stale CSS HMR or OS reduced-motion flags.
 */
function VerticalMarqueeColumn({
  items,
  direction,
  durationMs,
  className,
  prefix,
}: {
  items: readonly EditorialClientReview[];
  direction: "up" | "down";
  durationMs: number;
  className?: string;
  prefix: string;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const animationRef = React.useRef<Animation | null>(null);
  const hoveredRef = React.useRef(false);
  const inViewRef = React.useRef(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  React.useEffect(() => {
    const container = containerRef.current;
    const el = trackRef.current;
    if (!container || !el || typeof el.animate !== "function") return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const keyframes =
      direction === "up"
        ? [
            { transform: "translate3d(0, 0%, 0)" },
            { transform: "translate3d(0, -50%, 0)" },
          ]
        : [
            { transform: "translate3d(0, -50%, 0)" },
            { transform: "translate3d(0, 0%, 0)" },
          ];

    const animation = el.animate(keyframes, {
      duration: durationMs,
      iterations: Infinity,
      easing: "linear",
    });
    animation.pause();
    animationRef.current = animation;

    const syncPlayState = () => {
      if (inViewRef.current && !hoveredRef.current && !document.hidden) {
        animation.play();
      } else {
        animation.pause();
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inViewRef.current = entries.some((entry) => entry.isIntersecting);
              syncPlayState();
            },
            { rootMargin: "160px 0px" }
          )
        : null;

    if (observer) {
      observer.observe(container);
    } else {
      inViewRef.current = true;
      syncPlayState();
    }

    document.addEventListener("visibilitychange", syncPlayState);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncPlayState);
      animation.cancel();
      animationRef.current = null;
    };
  }, [direction, durationMs]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full overflow-hidden ${className ?? ""}`}
      onMouseEnter={() => {
        hoveredRef.current = true;
        animationRef.current?.pause();
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        if (inViewRef.current && !document.hidden) {
          animationRef.current?.play();
        }
      }}
    >
      <div
        ref={trackRef}
        className="flex h-max w-full shrink-0 flex-col will-change-transform"
      >
        <div className="flex shrink-0 flex-col gap-5 pb-5">
          {items.map((item) => (
            <ReviewMarqueeCard key={`${prefix}-a-${item.id}`} item={item} />
          ))}
        </div>
        {mounted ? (
          <div
            className="flex shrink-0 flex-col gap-5 pb-5"
            aria-hidden="true"
            data-nosnippet=""
          >
            {items.map((item) => (
              <ReviewMarqueeCard key={`${prefix}-b-${item.id}`} item={item} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Right-side open pocket vertical infinite linear marquee adapted from
 * `camp/components/marketing/TestimonialsSection.tsx` (Column 1 glides UP,
 * Column 2 glides DOWN continuously in an infinite linear counter-flow).
 */
export function FogReviewPocket({ reviews }: FogReviewPocketProps) {
  const midpoint = Math.ceil(reviews.length / 2);
  const col1Items = reviews.slice(0, midpoint);
  const col2Items = reviews.slice(midpoint);

  return (
    <div className="relative z-[16] flex w-full items-center justify-center px-4 pt-6 pb-24 sm:px-8 lg:ml-auto lg:w-[60%] lg:px-10 lg:pt-10 lg:pb-28">
      <div className="editorial-vertical-fade-mask relative h-[520px] w-full max-w-[660px] overflow-hidden sm:h-[600px] lg:h-[680px]">
        <div className="grid h-full grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Column 1: Infinite Linear Vertical Scroll UP */}
          <VerticalMarqueeColumn
            items={col1Items}
            direction="up"
            durationMs={22000}
            prefix="c1"
          />

          {/* Column 2: Infinite Linear Vertical Scroll DOWN */}
          <VerticalMarqueeColumn
            items={col2Items}
            direction="down"
            durationMs={25000}
            className="hidden sm:block"
            prefix="c2"
          />
        </div>
      </div>
    </div>
  );
}
