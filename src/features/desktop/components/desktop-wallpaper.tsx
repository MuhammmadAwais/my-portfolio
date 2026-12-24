"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { WALLPAPERS } from "@/config/portfolio-data";
import {
  useHasMaximizedWindow,
  useWindowStore,
} from "@/features/window-manager";
import { cn } from "@/lib/utils";

const DEFAULT_AVIF_WALLPAPERS: Record<string, string> = {
  "/assets/wallpapers/wallpaper-default.webp":
    "/assets/wallpapers/wallpaper-default.avif",
  "/assets/wallpapers/desktop-wallpaper-3.webp":
    "/assets/wallpapers/desktop-wallpaper-3.avif",
};

const emptySubscribe = () => () => {};

interface AuroraOrb {
  baseX: number;
  baseY: number;
  radius: number;
  speedX: number;
  speedY: number;
  phase: number;
  darkStops: readonly [string, string];
  lightStops: readonly [string, string];
}

const AURORA_ORBS: readonly AuroraOrb[] = [
  {
    baseX: 0.24,
    baseY: 0.34,
    radius: 0.56,
    speedX: 0.14,
    speedY: 0.11,
    phase: 0.4,
    darkStops: ["rgba(10, 132, 255, 0.48)", "rgba(10, 132, 255, 0)"],
    lightStops: ["rgba(0, 122, 255, 0.34)", "rgba(0, 122, 255, 0)"],
  },
  {
    baseX: 0.72,
    baseY: 0.28,
    radius: 0.52,
    speedX: -0.12,
    speedY: 0.13,
    phase: 2.1,
    darkStops: ["rgba(88, 86, 214, 0.46)", "rgba(88, 86, 214, 0)"],
    lightStops: ["rgba(94, 92, 230, 0.28)", "rgba(94, 92, 230, 0)"],
  },
  {
    baseX: 0.55,
    baseY: 0.74,
    radius: 0.5,
    speedX: 0.1,
    speedY: -0.15,
    phase: 4.0,
    darkStops: ["rgba(48, 209, 88, 0.22)", "rgba(48, 209, 88, 0)"],
    lightStops: ["rgba(52, 199, 89, 0.22)", "rgba(52, 199, 89, 0)"],
  },
];

/**
 * macOS Sequoia wallpaper substrate with a GPU-lightweight Dark/Light aurora
 * silk canvas that auto-pauses when hidden or covered by a maximized window,
 * falling back to static wallpaper imagery under reduced-motion preferences.
 */
export function DesktopWallpaper({ className }: { className?: string }) {
  const wallpaperId = useWindowStore((s) => s.wallpaperId);
  const hasMaximized = useHasMaximizedWindow();
  const { resolvedTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ targetX: 0, targetY: 0, x: 0, y: 0 });

  const selectedWallpaper =
    WALLPAPERS.find((w) => w.id === wallpaperId) ?? WALLPAPERS[0];

  const isAuroraActive =
    mounted && wallpaperId === "aurora" && !prefersReducedMotion;
  const isLightMode = mounted && resolvedTheme === "light";

  useEffect(() => {
    if (!isAuroraActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    let lastTimestamp = 0;

    const resize = () => {
      // Render at 0.35x viewport resolution for crisp organic blur with minimal GPU fill
      const scale = 0.35;
      canvas.width = Math.max(320, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(200, Math.floor(window.innerHeight * scale));
    };

    const drawFrame = () => {
      const { width, height } = canvas;
      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.04;
      p.y += (p.targetY - p.y) * 0.04;

      const bg = ctx.createLinearGradient(0, 0, width, height);
      if (isLightMode) {
        bg.addColorStop(0, "#e8effc");
        bg.addColorStop(0.55, "#dbe7fb");
        bg.addColorStop(1, "#edf2fb");
      } else {
        bg.addColorStop(0, "#050712");
        bg.addColorStop(0.5, "#0b1126");
        bg.addColorStop(1, "#07080d");
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      for (const orb of AURORA_ORBS) {
        const cx =
          (orb.baseX + Math.sin(time * orb.speedX + orb.phase) * 0.09 + p.x) *
          width;
        const cy =
          (orb.baseY + Math.cos(time * orb.speedY + orb.phase) * 0.09 + p.y) *
          height;
        const r = orb.radius * Math.max(width, height);

        const grad = ctx.createRadialGradient(cx, cy, minDim * 0.02, cx, cy, r);
        const [startColor, endColor] = isLightMode
          ? orb.lightStops
          : orb.darkStops;
        grad.addColorStop(0, startColor);
        grad.addColorStop(1, endColor);

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const tick = (timestamp: number) => {
      if (document.hidden || hasMaximized) {
        rafId = 0;
        return;
      }
      if (lastTimestamp === 0) lastTimestamp = timestamp;
      const delta = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
      lastTimestamp = timestamp;
      time += delta;

      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startOrStop = () => {
      if (document.hidden || hasMaximized) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        return;
      }
      if (!rafId) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.targetX =
        (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.05;
      pointerRef.current.targetY =
        (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.05;
    };

    resize();
    drawFrame();
    startOrStop();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("visibilitychange", startOrStop);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", startOrStop);
    };
  }, [isAuroraActive, isLightMode, hasMaximized]);

  const lightImage =
    "lightImage" in selectedWallpaper
      ? selectedWallpaper.lightImage
      : undefined;
  const activeWebpSrc =
    isLightMode && lightImage ? lightImage : selectedWallpaper.previewImage;
  const activeAvifSrc = DEFAULT_AVIF_WALLPAPERS[activeWebpSrc];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden select-none",
        className
      )}
    >
      {/* Single-Fetch Active Theme Wallpaper Layer (Zero Dual Dark/Light Preload) */}
      <picture className="block size-full">
        {activeAvifSrc ? (
          <source type="image/avif" srcSet={activeAvifSrc} />
        ) : null}
        <img
          src={activeWebpSrc}
          alt=""
          width={1920}
          height={1080}
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-center"
        />
      </picture>

      {isAuroraActive ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-95 transition-opacity duration-500"
        />
      ) : null}
    </div>
  );
}
