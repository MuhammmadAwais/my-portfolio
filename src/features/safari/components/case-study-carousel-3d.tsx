"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/types";

export interface CaseStudyCarousel3DProps {
  currentSlug: string;
  projects: readonly PortfolioProject[];
}

interface CarouselCardItem {
  key: string;
  slug: string;
  shortName: string;
  year: string;
  tagline: string;
  image: string;
  viewLabel: string;
}

const AUTO_ROTATE_DEG_PER_SEC = 8.5;

function normalizeAngle(deg: number): number {
  let a = ((((deg + 180) % 360) + 360) % 360) - 180;
  if (a === -180) a = 180;
  return a;
}

/**
 * Concave 3D Cylindrical Infinite Case Study Carousel (Linda Voss geometry):
 * - Pure GPU CSS 3D transforms + single `requestAnimationFrame` loop (zero WebGL overhead,
 *   zero React re-renders per frame)
 * - Populates an 8-card seamless curved horizon with 2 distinct curated screens from each
 *   of the 4 other projects, interleaved so no project repeats side-by-side
 * - Pure images only at rest; hovering any card smoothly decelerates rotation to a stop
 *   and reveals a bottom-to-top Matte Petrol gradient + feathered backdrop blur with title & link
 * - Supports interactive mouse-drag & touch-swipe spinning with smooth inertial decay
 */
export function CaseStudyCarousel3D({
  currentSlug,
  projects,
}: CaseStudyCarousel3DProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const angleRef = useRef(0);
  const speedRef = useRef(AUTO_ROTATE_DEG_PER_SEC);
  const dragVelocityRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const didDragRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);

  // Build 8 distinct interleaved cards (2 screens per other project: A1, B1, C1, D1, A2, B2, C2, D2)
  const cards = useMemo<readonly CarouselCardItem[]>(() => {
    const others = projects.filter((p) => p.slug !== currentSlug);
    if (others.length === 0) return [];

    const firstPass: CarouselCardItem[] = [];
    const secondPass: CarouselCardItem[] = [];

    for (const proj of others) {
      const primaryImg = proj.posterImage;
      const altSlide = (proj.caseStudy.gallerySlides ?? []).find(
        (s) => s.image !== primaryImg
      );
      const secondaryImg =
        altSlide?.image ??
        proj.caseStudy.narrative?.decisionsFigure?.image ??
        primaryImg;

      firstPass.push({
        key: `${proj.slug}-primary`,
        slug: proj.slug,
        shortName: proj.shortName,
        year: proj.year,
        tagline: proj.tagline,
        image: primaryImg,
        viewLabel: proj.caseStudy.narrative?.tags?.[0] ?? "Case Study",
      });

      secondPass.push({
        key: `${proj.slug}-secondary`,
        slug: proj.slug,
        shortName: proj.shortName,
        year: proj.year,
        tagline: proj.tagline,
        image: secondaryImg,
        viewLabel: altSlide?.tag ?? "Architecture",
      });
    }

    return [...firstPass, ...secondPass];
  }, [currentSlug, projects]);

  useEffect(() => {
    const count = cards.length;
    if (count === 0) return;

    const stepDeg = 360 / count;
    let rafId = 0;
    let prevTime = performance.now();

    const getGeometry = () => {
      const stageWidth = stageRef.current?.clientWidth ?? 1280;
      if (stageWidth < 640) {
        return { radius: 390, zShift: 280, perspective: 820 };
      }
      if (stageWidth < 1024) {
        return { radius: 500, zShift: 360, perspective: 960 };
      }
      return { radius: 600, zShift: 440, perspective: 1100 };
    };

    const layoutCards = () => {
      const { radius, zShift, perspective } = getGeometry();
      if (stageRef.current) {
        stageRef.current.style.perspective = `${perspective}px`;
      }

      const baseAngle = angleRef.current;
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const relAngle = normalizeAngle(baseAngle + i * stepDeg);
        const absAngle = Math.abs(relAngle);

        if (absAngle > 84) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
          continue;
        }

        const fadeOpacity =
          absAngle <= 68 ? 1 : Math.max(0, 1 - (absAngle - 68) / 16);

        el.style.visibility = "visible";
        el.style.opacity = fadeOpacity.toFixed(3);
        el.style.pointerEvents = absAngle < 76 ? "auto" : "none";
        el.style.zIndex = String(Math.round(100 - absAngle));
        el.style.transform = `translateZ(${zShift}px) rotateY(${relAngle.toFixed(3)}deg) translateZ(${-radius}px)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      if (!isDraggingRef.current) {
        const targetSpeed =
          prefersReducedMotion || isHoveredRef.current
            ? 0
            : AUTO_ROTATE_DEG_PER_SEC;

        // Smooth exponential deceleration on hover pause & gentle acceleration on leave
        const damping = isHoveredRef.current ? 8.5 : 3.2;
        const blend = 1 - Math.exp(-dt * damping);
        speedRef.current += (targetSpeed - speedRef.current) * blend;

        // Decay any leftover drag spin inertia cleanly
        if (Math.abs(dragVelocityRef.current) > 0.05) {
          angleRef.current += dragVelocityRef.current * dt;
          dragVelocityRef.current *= Math.exp(-dt * 4.5);
        } else {
          dragVelocityRef.current = 0;
        }

        angleRef.current += speedRef.current * dt;
      }

      layoutCards();
      rafId = window.requestAnimationFrame(tick);
    };

    layoutCards();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [cards.length, prefersReducedMotion]);

  if (cards.length === 0) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDraggingRef.current = true;
    setIsDragging(true);
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    dragDistanceRef.current = 0;
    dragVelocityRef.current = 0;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dtSec = Math.max(0.008, (now - lastPointerTimeRef.current) / 1000);

    dragDistanceRef.current += Math.abs(dx);
    if (dragDistanceRef.current > 8) {
      didDragRef.current = true;
    }

    // Drag right rotates concave horizon naturally right (-angle shifts x' = -R*sin(a) right)
    const deltaAngle = -dx * 0.13;
    angleRef.current += deltaAngle;
    dragVelocityRef.current = deltaAngle / dtSec;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (didDragRef.current) {
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 140);
    }
  };

  return (
    <section
      aria-label="More case studies"
      className="border-showcase-border relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip border-t pt-16 pb-14 sm:pt-24 sm:pb-20"
    >
      {/* Single Clean Editorial Heading Above the Curved 3D Ring */}
      <h2 className="text-showcase-ink px-6 text-center text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
        More{" "}
        <em className="font-display text-showcase-accent text-[1.12em] font-normal italic">
          case studies
        </em>
      </h2>

      {/* Concave 3D Cylindrical Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className={`carousel-3d-horizon-mask relative mt-10 h-[270px] w-full overflow-hidden select-none sm:mt-14 sm:h-[340px] lg:h-[400px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          ref={stageRef}
          className="relative h-full w-full [transform-style:preserve-3d]"
        >
          {cards.map((item, idx) => (
            <Link
              key={item.key}
              href={`/projects/${item.slug}/case-study`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              draggable={false}
              onClick={(e) => {
                if (didDragRef.current) {
                  e.preventDefault();
                }
              }}
              onPointerEnter={() => {
                isHoveredRef.current = true;
              }}
              onPointerLeave={() => {
                isHoveredRef.current = false;
              }}
              onFocus={() => {
                isHoveredRef.current = true;
              }}
              onBlur={() => {
                isHoveredRef.current = false;
              }}
              aria-label={`Read ${item.shortName} case study`}
              className="group inspector-plate focus-visible:outline-ring absolute inset-0 m-auto block h-[196px] w-[262px] overflow-hidden rounded-xl will-change-transform [backface-visibility:hidden] focus-visible:outline-2 sm:h-[252px] sm:w-[336px] lg:h-[300px] lg:w-[400px]"
            >
              {/* Pure Image at Rest */}
              <Image
                src={item.image}
                alt={`${item.shortName} — ${item.viewLabel}`}
                fill
                sizes="(max-width: 640px) 262px, (max-width: 1024px) 336px, 400px"
                draggable={false}
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.045]"
              />

              {/* Bottom-to-Top Feathered Backdrop Blur Mask (Hover Only) */}
              <div
                aria-hidden="true"
                className="carousel-hover-blur pointer-events-none absolute inset-x-0 bottom-0 h-[62%] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
              />

              {/* Bottom-to-Top Matte Petrol Blue Gradient Wash (Hover Only) */}
              <div
                aria-hidden="true"
                className="carousel-hover-petrol pointer-events-none absolute inset-x-0 bottom-0 h-[76%] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
              />

              {/* Bottom Hover Editorial Caption & Action */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-3 flex-col gap-1 p-5 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-6">
                <span className="text-editorial-accent-foreground/75 font-mono text-[10px] tracking-[0.18em] uppercase">
                  {item.year} · {item.viewLabel}
                </span>
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-editorial-accent-foreground truncate text-lg font-semibold tracking-[-0.02em] sm:text-xl">
                      {item.shortName}
                    </h3>
                    <p className="text-editorial-accent-foreground/80 mt-0.5 line-clamp-1 text-xs">
                      {item.tagline}
                    </p>
                  </div>
                  <span className="bg-editorial-accent-foreground/15 text-editorial-accent-foreground inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium backdrop-blur-md">
                    <span>Read</span>
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
