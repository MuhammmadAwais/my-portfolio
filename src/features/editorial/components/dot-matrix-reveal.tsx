"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface DotMatrixRevealProps {
  colors: readonly (readonly [number, number, number])[];
  animationSpeed?: number;
  dotSize?: number;
  totalSize?: number;
  containerClassName?: string;
  showGradient?: boolean;
}

const OPACITIES = [0.22, 0.28, 0.34, 0.45, 0.5, 0.58, 0.72, 0.8, 0.88, 1];

function pseudoRandom(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Lightweight HTML5 2D `<canvas>` dot-matrix reveal replicating
 * `portfolio-main/CanvasRevealEffect.tsx` radial wave shimmer without
 * allocating extra WebGL contexts alongside the 4 R3F 3D viewports.
 */
export function DotMatrixReveal({
  colors,
  animationSpeed = 3.5,
  dotSize = 2.5,
  totalSize = 6,
  containerClassName,
  showGradient = true,
}: DotMatrixRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      const elapsedSec = prefersReducedMotion ? 4.0 : (now - startTime) / 1000;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / totalSize);
      const rows = Math.ceil(height / totalSize);
      const centerCol = cols / 2;
      const centerRow = rows / 2;
      const offsetX = Math.floor((width - cols * totalSize) / 2);
      const offsetY = Math.floor((height - rows * totalSize) / 2);

      const palette = colors.length > 0 ? colors : [[10, 132, 255]];

      for (let gx = 0; gx < cols; gx++) {
        for (let gy = 0; gy < rows; gy++) {
          const dx = gx - centerCol;
          const dy = gy - centerRow;
          const dist = Math.hypot(dx, dy);
          const seed = pseudoRandom(gx, gy);
          const introOffset = dist * 0.018 + seed * 0.22;

          if (elapsedSec * animationSpeed * 0.45 < introOffset) {
            continue;
          }

          const stepBucket = Math.floor(elapsedSec / 0.35 + seed * 10);
          const shimmer = pseudoRandom(gx + stepBucket * 0.13, gy + 1.0);
          const alpha =
            OPACITIES[Math.min(OPACITIES.length - 1, Math.floor(shimmer * 10))];
          const rgb = palette[Math.floor(seed * palette.length)] ?? palette[0];

          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
          ctx.fillRect(
            offsetX + gx * totalSize,
            offsetY + gy * totalSize,
            dotSize,
            dotSize
          );
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    rafId = window.requestAnimationFrame(drawFrame);

    const observer = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) {
        drawFrame(performance.now());
      }
    });
    observer.observe(canvas);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [animationSpeed, colors, dotSize, totalSize]);

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden rounded-3xl",
        containerClassName
      )}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {showGradient && (
        <div
          aria-hidden="true"
          className="from-editorial-bg via-editorial-bg/45 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
        />
      )}
    </div>
  );
}
