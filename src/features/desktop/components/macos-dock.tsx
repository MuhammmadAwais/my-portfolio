"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { DOCK_APPS } from "@/config/portfolio-data";
import {
  APPLE_SPRING,
  MOMENTUM_SPRING,
  useHasMaximizedWindow,
  useWindowStore,
} from "@/features/window-manager";
import { cn } from "@/lib/utils";
import type { DockAppItem } from "@/types";

const MAX_ICON_SCALE = 1.42;
const MAX_ICON_LIFT = -10;
const DISTANCE_RANGE = 135;

interface DockIconProps {
  app: DockAppItem;
  mouseX: MotionValue<number>;
  measureTick: number;
  onActivate: () => void;
}

const DockIconItem = React.memo(function DockIconItem({
  app,
  mouseX,
  measureTick,
  onActivate,
}: DockIconProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const centerXRef = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Atomic primitive boolean selector: dragging/resizing windows never re-renders the Dock
  const isActive = useWindowStore((s) =>
    app.id === "trash"
      ? s.windows.finder.isOpen &&
        s.windows.finder.data?.kind === "finder-location" &&
        s.windows.finder.data.location === "archive"
      : Boolean(s.windows[app.id]?.isOpen)
  );

  // Cache icon center X strictly on resize or Dock pointer-enter (0ms boot ForcedReflow)
  useEffect(() => {
    if (measureTick === 0) return;
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      centerXRef.current = rect.left + rect.width / 2;
    }
  }, [measureTick]);

  const distance = useTransform(mouseX, (val) => {
    if (!Number.isFinite(val)) return DISTANCE_RANGE + 1;
    if (centerXRef.current === null) {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return DISTANCE_RANGE + 1;
      centerXRef.current = rect.left + rect.width / 2;
    }
    return val - centerXRef.current;
  });

  const targetScale = useTransform(
    distance,
    [-DISTANCE_RANGE, 0, DISTANCE_RANGE],
    prefersReducedMotion ? [1, 1, 1] : [1, MAX_ICON_SCALE, 1]
  );

  const targetY = useTransform(
    distance,
    [-DISTANCE_RANGE, 0, DISTANCE_RANGE],
    prefersReducedMotion ? [0, 0, 0] : [0, MAX_ICON_LIFT, 0]
  );

  const scale = useSpring(targetScale, {
    mass: 0.12,
    stiffness: 220,
    damping: 16,
  });

  const y = useSpring(targetY, {
    mass: 0.12,
    stiffness: 220,
    damping: 16,
  });

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {hovered ? (
          <m.span
            role="tooltip"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }
            }
            animate={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
            }
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 3 }}
            transition={
              prefersReducedMotion ? { duration: 0.12 } : MOMENTUM_SPRING
            }
            className="border-glass-border bg-window text-text-primary shadow-window pointer-events-none absolute -top-11 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap backdrop-blur-xl"
          >
            {app.name}
          </m.span>
        ) : null}
      </AnimatePresence>

      <m.button
        ref={ref}
        type="button"
        style={{ scale, y, transformOrigin: "bottom center" }}
        onClick={onActivate}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Open ${app.name}`}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
        className="focus-visible:outline-ring relative flex size-12 items-center justify-center rounded-2xl transition-shadow will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Image
          src={app.icon}
          alt={app.name}
          width={80}
          height={80}
          loading="eager"
          className="h-full w-full object-contain drop-shadow-md"
        />
      </m.button>

      <span
        aria-hidden="true"
        className={cn(
          "bg-text-primary mt-1 size-1 rounded-full transition-opacity duration-150",
          isActive ? "opacity-90" : "opacity-0"
        )}
      />
    </div>
  );
});

/**
 * Floating bottom macOS Dock with compositor-only Gaussian cursor-distance
 * spring magnification (cached icon rects, zero pointermove reflows), atomic
 * active-dot selectors, and auto-hiding during windowed fullscreen.
 */
export function MacosDock() {
  const mouseX = useMotionValue(Infinity);
  const prefersReducedMotion = useReducedMotion();
  const openWindow = useWindowStore((s) => s.openWindow);
  const hasMaximizedWindow = useHasMaximizedWindow();

  const [isHoverRevealed, setIsHoverRevealed] = useState(false);
  const [measureTick, setMeasureTick] = useState(0);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => setMeasureTick((t) => t + 1);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const revealDock = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setIsHoverRevealed(true);
    setMeasureTick((t) => t + 1);
  };

  const scheduleHideDock = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setIsHoverRevealed(false);
      hideTimerRef.current = null;
    }, 280);
  };

  const dockHidden = hasMaximizedWindow && !isHoverRevealed;

  const handleActivate = useCallback(
    (app: DockAppItem) => {
      if (app.id === "trash") {
        openWindow(
          "finder",
          { kind: "finder-location", location: "archive" },
          "Archive — Finder"
        );
        return;
      }
      openWindow(app.id);
    },
    [openWindow]
  );

  return (
    <LazyMotion features={domAnimation} strict>
      {/* Bottom-Edge Hot Zone: reveals auto-hidden Dock on hover during windowed fullscreen */}
      {hasMaximizedWindow ? (
        <div
          aria-hidden="true"
          onPointerEnter={revealDock}
          className="fixed inset-x-0 bottom-0 z-[915] hidden h-3 md:block"
        />
      ) : null}

      <m.nav
        aria-label="Application Dock"
        initial={false}
        animate={{
          y: dockHidden ? 108 : 0,
          opacity: dockHidden ? 0 : 1,
        }}
        transition={prefersReducedMotion ? { duration: 0.14 } : APPLE_SPRING}
        onPointerEnter={revealDock}
        onPointerLeave={() => {
          mouseX.set(Infinity);
          if (hasMaximizedWindow) scheduleHideDock();
        }}
        className={cn(
          "fixed bottom-3 left-1/2 z-[920] hidden -translate-x-1/2 select-none md:block",
          dockHidden && "pointer-events-none"
        )}
      >
        <div
          onPointerEnter={() => setMeasureTick((t) => t + 1)}
          onPointerMove={(e) => mouseX.set(e.clientX)}
          onPointerLeave={() => mouseX.set(Infinity)}
          className="rounded-dock macos-dock-vibrancy border-glass-highlight bg-dock shadow-dock flex h-[72px] items-end gap-3 border px-3.5 pt-2 pb-1.5 backdrop-blur-2xl backdrop-saturate-200"
        >
          {DOCK_APPS.map((app) => (
            <DockIconItem
              key={app.id}
              app={app}
              mouseX={mouseX}
              measureTick={measureTick}
              onActivate={() => handleActivate(app)}
            />
          ))}
        </div>
      </m.nav>
    </LazyMotion>
  );
}
