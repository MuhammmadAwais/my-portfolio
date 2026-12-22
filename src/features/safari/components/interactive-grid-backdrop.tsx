"use client";

import * as React from "react";
import { useEffect, useRef } from "react";

/**
 * Background `64px × 64px` dimmed boxes grid with cursor-tracked radial glow,
 * ported from `Ride-WP/src/features/landing/LandingPage.tsx`.
 * Uses passive listeners + `requestAnimationFrame` CSS variable mutation
 * (`--mouse-x`, `--mouse-y`) so hover tracking triggers zero React re-renders
 * and zero forced `getBoundingClientRect` reflows.
 */
export function InteractiveGridBackdrop() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    let rafId: number | null = null;
    let lastClientX = -999;
    let lastClientY = -999;
    let hasPointer = false;

    const flushCoordinates = () => {
      rafId = null;
      if (!gridRef.current || !hasPointer) return;
      gridRef.current.style.setProperty("--mouse-x", `${lastClientX}px`);
      gridRef.current.style.setProperty(
        "--mouse-y",
        `${lastClientY + window.scrollY}px`
      );
      gridRef.current.dataset.active = "true";
    };

    const scheduleFlush = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(flushCoordinates);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      hasPointer = true;
      scheduleFlush();
    };

    const handleScroll = () => {
      if (!hasPointer) return;
      scheduleFlush();
    };

    const handlePointerLeave = () => {
      hasPointer = false;
      if (gridRef.current) {
        gridRef.current.dataset.active = "false";
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.documentElement.addEventListener(
      "mouseleave",
      handlePointerLeave,
      {
        passive: true,
      }
    );

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave
      );
    };
  }, []);

  return (
    <div
      ref={gridRef}
      aria-hidden="true"
      data-active="false"
      className="case-study-grid-bg"
    />
  );
}
