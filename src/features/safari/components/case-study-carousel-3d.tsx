"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

interface CarouselGeometry {
  radius: number;
  zShift: number;
  perspective: number;
  cardW: number;
  cardH: number;
}

const AUTO_ROTATE_DEG_PER_SEC = 8.5;

function normalizeAngle(deg: number): number {
  let a = ((((deg + 180) % 360) + 360) % 360) - 180;
  if (a === -180) a = 180;
  return a;
}

function getCarouselGeometry(viewportWidth: number): CarouselGeometry {
  if (viewportWidth < 640) {
    return {
      radius: 390,
      zShift: 280,
      perspective: 820,
      cardW: 262,
      cardH: 196,
    };
  }
  if (viewportWidth < 1024) {
    return {
      radius: 500,
      zShift: 360,
      perspective: 960,
      cardW: 336,
      cardH: 252,
    };
  }
  return {
    radius: 600,
    zShift: 440,
    perspective: 1100,
    cardW: 400,
    cardH: 300,
  };
}

/**
 * Exact 3D ray-plane hit test matching CSS `translateZ(zShift) rotateY(a) translateZ(-radius)`
 * under `perspective`. Immune to browser `preserve-3d` hit-testing quirks and detects
 * cards gliding beneath a stationary cursor with zero DOM layout reads per frame.
 */
function pickCardAtPoint(
  mx: number,
  my: number,
  baseAngle: number,
  count: number,
  geo: CarouselGeometry
): number {
  const stepDeg = 360 / count;
  const { radius: R, zShift: Z0, perspective: P, cardW, cardH } = geo;
  const halfW = cardW * 0.5;
  const halfH = cardH * 0.5;

  let bestIdx = -1;
  let bestT = Infinity;

  for (let i = 0; i < count; i++) {
    const relAngle = normalizeAngle(baseAngle + i * stepDeg);
    if (Math.abs(relAngle) > 84) continue;

    const rad = (relAngle * Math.PI) / 180;
    const sinA = Math.sin(rad);
    const cosA = Math.cos(rad);

    const denom = P * cosA - mx * sinA;
    if (denom <= 1e-4) continue;

    const num = R + (P - Z0) * cosA;
    const t = num / denom;
    if (t <= 0 || t >= bestT) continue;

    const qx = t * mx;
    const qy = t * my;
    if (Math.abs(qy) > halfH) continue;

    const qz = P * (1 - t);
    const cx = -R * sinA;
    const cz = Z0 - R * cosA;
    const localX = (qx - cx) * cosA - (qz - cz) * sinA;

    if (Math.abs(localX) <= halfW) {
      bestT = t;
      bestIdx = i;
    }
  }

  return bestIdx;
}

/**
 * Concave 3D Cylindrical Infinite Case Study Carousel (Linda Voss geometry):
 * - Pure GPU CSS 3D transforms + single `requestAnimationFrame` loop (zero WebGL overhead,
 *   zero React re-renders per frame)
 * - Populates an 8-card seamless curved horizon with 2 distinct curated screens from each
 *   of the 4 other projects, interleaved so no project repeats side-by-side
 * - Shadowless clean plates at rest; analytical 3D ray-plane hover detection guarantees
 *   every card at every angle smoothly halts rotation and reveals the bottom-to-top Matte
 *   Petrol gradient + feathered backdrop blur with title & link
 * - Supports interactive mouse-drag & touch-swipe spinning with smooth inertial decay
 */
export function CaseStudyCarousel3D({
  currentSlug,
  projects,
}: CaseStudyCarousel3DProps) {
  const router = useRouter();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const angleRef = useRef(0);
  const speedRef = useRef(AUTO_ROTATE_DEG_PER_SEC);
  const dragVelocityRef = useRef(0);

  const pointerInsideRef = useRef(false);
  const pointerClientRef = useRef({ x: 0, y: 0 });
  const viewportRectRef = useRef({
    left: 0,
    top: 0,
    width: 1280,
    height: 400,
  });

  const hoveredIndexRef = useRef(-1);
  const focusedIndexRef = useRef(-1);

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

  const applyActiveCardDom = useCallback((nextIdx: number) => {
    const prevIdx = hoveredIndexRef.current;
    if (prevIdx === nextIdx) return;

    if (prevIdx >= 0 && cardRefs.current[prevIdx]) {
      cardRefs.current[prevIdx]!.dataset.hovered = "false";
    }
    if (nextIdx >= 0 && cardRefs.current[nextIdx]) {
      cardRefs.current[nextIdx]!.dataset.hovered = "true";
    }

    hoveredIndexRef.current = nextIdx;
    if (viewportRef.current) {
      viewportRef.current.dataset.cardHovered = nextIdx >= 0 ? "true" : "false";
    }
  }, []);

  useEffect(() => {
    const count = cards.length;
    if (count === 0) return;

    const stepDeg = 360 / count;
    let rafId = 0;
    let prevTime = performance.now();
    let isVisible = false;

    const syncViewportRect = () => {
      const rect = viewportRef.current?.getBoundingClientRect();
      if (!rect) return;
      viewportRectRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    };

    syncViewportRect();
    window.addEventListener("resize", syncViewportRect, { passive: true });
    window.addEventListener("scroll", syncViewportRect, { passive: true });

    const layoutCards = (): CarouselGeometry => {
      const geo = getCarouselGeometry(window.innerWidth);
      if (viewportRef.current) {
        viewportRef.current.style.perspective = `${geo.perspective}px`;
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
        el.style.pointerEvents = "auto";
        el.style.transform = `translateZ(${geo.zShift}px) rotateY(${relAngle.toFixed(3)}deg) translateZ(${-geo.radius}px)`;
      }

      return geo;
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      const geo = getCarouselGeometry(window.innerWidth);

      // Analytical 3D ray-plane hover detection (works at every angle & under stationary pointer)
      if (pointerInsideRef.current && !isDraggingRef.current) {
        const rect = viewportRectRef.current;
        const mx = pointerClientRef.current.x - (rect.left + rect.width * 0.5);
        const my = pointerClientRef.current.y - (rect.top + rect.height * 0.5);
        const hitIdx = pickCardAtPoint(mx, my, angleRef.current, count, geo);
        applyActiveCardDom(hitIdx);
      } else if (hoveredIndexRef.current !== -1) {
        applyActiveCardDom(-1);
      }

      const isPaused =
        prefersReducedMotion ||
        hoveredIndexRef.current !== -1 ||
        focusedIndexRef.current !== -1;

      if (!isDraggingRef.current) {
        const targetSpeed = isPaused ? 0 : AUTO_ROTATE_DEG_PER_SEC;

        // Smooth exponential deceleration on hover pause & gentle acceleration on leave
        const damping = isPaused ? 10 : 3.2;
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

    const syncPlayback = () => {
      if (isVisible && !document.hidden) {
        if (!rafId) {
          prevTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    layoutCards();

    let observer: IntersectionObserver | null = null;
    if (viewportRef.current && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) syncViewportRect();
          syncPlayback();
        },
        { rootMargin: "200px 0px" }
      );
      observer.observe(viewportRef.current);
    } else {
      isVisible = true;
      syncPlayback();
    }

    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncViewportRect);
      window.removeEventListener("scroll", syncViewportRect);
    };
  }, [applyActiveCardDom, cards.length, prefersReducedMotion]);

  if (cards.length === 0) return null;

  const updatePointerCoords = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = viewportRef.current?.getBoundingClientRect();
    if (rect) {
      viewportRectRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    }
    pointerInsideRef.current = true;
    pointerClientRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerCoords(e);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (e.pointerType === "mouse") {
      updatePointerCoords(e);
    }
    isDraggingRef.current = true;
    setIsDragging(true);
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    dragDistanceRef.current = 0;
    dragVelocityRef.current = 0;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      updatePointerCoords(e);
    }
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

  const handlePointerLeave = () => {
    pointerInsideRef.current = false;
    applyActiveCardDom(-1);
    endDrag();
  };

  const handleViewportClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) return;
    // If native Link hit-testing already captured the click, let Next.js Link handle it
    if ((e.target as HTMLElement | null)?.closest("a")) return;
    // Fallback for recessed center cards if browser 3D hit-test landed on viewport
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - (rect.left + rect.width * 0.5);
    const my = e.clientY - (rect.top + rect.height * 0.5);
    const hitIdx = pickCardAtPoint(
      mx,
      my,
      angleRef.current,
      cards.length,
      getCarouselGeometry(window.innerWidth)
    );
    if (hitIdx >= 0 && hitIdx < cards.length) {
      router.push(`/projects/${cards[hitIdx].slug}/case-study`);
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

      {/* Concave 3D Cylindrical Viewport (`perspective` isolated from `preserve-3d`) */}
      <div
        ref={viewportRef}
        data-card-hovered="false"
        onPointerEnter={handlePointerEnter}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={handlePointerLeave}
        onClick={handleViewportClick}
        className={`carousel-3d-horizon-mask relative mt-10 h-[270px] w-full overflow-hidden select-none sm:mt-14 sm:h-[340px] lg:h-[400px] ${
          isDragging
            ? "cursor-grabbing"
            : "cursor-grab data-[card-hovered=true]:cursor-pointer"
        }`}
      >
        <div
          ref={stageRef}
          className="pointer-events-none relative h-full w-full [transform-style:preserve-3d]"
        >
          {cards.map((item, idx) => (
            <Link
              key={item.key}
              href={`/projects/${item.slug}/case-study`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-hovered="false"
              draggable={false}
              onClick={(e) => {
                if (didDragRef.current) {
                  e.preventDefault();
                }
              }}
              onFocus={() => {
                focusedIndexRef.current = idx;
              }}
              onBlur={() => {
                if (focusedIndexRef.current === idx) {
                  focusedIndexRef.current = -1;
                }
              }}
              aria-label={`Read ${item.shortName} case study`}
              className="group border-showcase-border bg-showcase-surface focus-visible:outline-ring absolute inset-0 m-auto block h-[196px] w-[262px] overflow-hidden rounded-xl border will-change-transform [backface-visibility:hidden] focus-visible:outline-2 sm:h-[252px] sm:w-[336px] lg:h-[300px] lg:w-[400px]"
            >
              {/* Pure Image at Rest */}
              <Image
                src={item.image}
                alt={`${item.shortName} — ${item.viewLabel}`}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 262px, (max-width: 1024px) 336px, 400px"
                draggable={false}
                className="object-cover object-top transition-transform duration-500 ease-out group-focus-visible:scale-[1.045] group-data-[hovered=true]:scale-[1.045]"
              />

              {/* Bottom-to-Top Feathered Backdrop Blur Mask (Hover Only) */}
              <div
                aria-hidden="true"
                className="carousel-hover-blur pointer-events-none absolute inset-x-0 bottom-0 h-[62%] opacity-0 transition-opacity duration-300 ease-out group-focus-visible:opacity-100 group-data-[hovered=true]:opacity-100"
              />

              {/* Bottom-to-Top Matte Petrol Blue Gradient Wash (Hover Only) */}
              <div
                aria-hidden="true"
                className="carousel-hover-petrol pointer-events-none absolute inset-x-0 bottom-0 h-[76%] opacity-0 transition-opacity duration-300 ease-out group-focus-visible:opacity-100 group-data-[hovered=true]:opacity-100"
              />

              {/* Bottom Hover Editorial Caption & Action */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-3 flex-col gap-1 p-5 opacity-0 transition-all duration-300 ease-out group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-data-[hovered=true]:translate-y-0 group-data-[hovered=true]:opacity-100 sm:p-6">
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
