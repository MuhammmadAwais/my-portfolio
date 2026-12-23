"use client";

import * as React from "react";
import { useEffect, useRef } from "react";

/**
 * Hero-only `64px × 64px` dimmed boxes grid with cursor-tracked radial glow
 * (`Ride-WP` pattern) that fades smoothly out at the bottom of the hero band
 * via `.case-study-grid-bg` mask-image—keeping the editorial reading column clean.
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
      const node = gridRef.current;
      if (!node || !hasPointer) return;

      const rect = node.getBoundingClientRect();
      const insideVertical =
        lastClientY >= rect.top - 160 && lastClientY <= rect.bottom + 120;

      if (!insideVertical) {
        node.dataset.active = "false";
        return;
      }

      node.style.setProperty("--mouse-x", `${lastClientX - rect.left}px`);
      node.style.setProperty("--mouse-y", `${lastClientY - rect.top}px`);
      node.dataset.active = "true";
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
      { passive: true }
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
