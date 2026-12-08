"use client";

import * as React from "react";
import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { DOCK_APPS } from "@/config/portfolio-data";
import { MOMENTUM_SPRING, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";
import type { DockAppItem } from "@/types";

const BASE_ICON_SIZE = 48;
const MAX_ICON_SIZE = 70;
const DISTANCE_RANGE = 135;

interface DockIconProps {
  app: DockAppItem;
  mouseX: MotionValue<number>;
  isActive: boolean;
  onActivate: () => void;
}

function DockIconItem({ app, mouseX, isActive, onActivate }: DockIconProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const distance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || !Number.isFinite(val)) return DISTANCE_RANGE + 1;
    return val - (rect.left + rect.width / 2);
  });

  const targetSize = useTransform(
    distance,
    [-DISTANCE_RANGE, 0, DISTANCE_RANGE],
    prefersReducedMotion
      ? [BASE_ICON_SIZE, BASE_ICON_SIZE, BASE_ICON_SIZE]
      : [BASE_ICON_SIZE, MAX_ICON_SIZE, BASE_ICON_SIZE]
  );

  const size = useSpring(targetSize, {
    mass: 0.12,
    stiffness: 220,
    damping: 16,
  });

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {hovered ? (
          <motion.span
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
            className="border-glass-border bg-window text-text-primary shadow-window pointer-events-none absolute -top-9 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap backdrop-blur-xl"
          >
            {app.name}
          </motion.span>
        ) : null}
      </AnimatePresence>

      <motion.button
        ref={ref}
        type="button"
        style={{ width: size, height: size }}
        onClick={onActivate}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Open ${app.name}`}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
        className="focus-visible:outline-ring relative flex items-center justify-center rounded-2xl transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Image
          src={app.icon}
          alt={app.name}
          width={80}
          height={80}
          className="h-full w-full object-contain drop-shadow-md"
        />
      </motion.button>

      <span
        aria-hidden="true"
        className={cn(
          "bg-text-primary mt-1 size-1 rounded-full transition-opacity duration-150",
          isActive ? "opacity-90" : "opacity-0"
        )}
      />
    </div>
  );
}

/**
 * Floating bottom macOS Dock with Gaussian cursor-distance spring magnification,
 * accessible tooltips, and active open-window indicator dots.
 */
export function MacosDock() {
  const mouseX = useMotionValue(Infinity);
  const windows = useWindowStore((s) => s.windows);
  const openWindow = useWindowStore((s) => s.openWindow);

  const handleActivate = (app: DockAppItem) => {
    if (app.id === "trash") {
      openWindow(
        "finder",
        { kind: "finder-location", location: "archive" },
        "Archive — Finder"
      );
      return;
    }
    openWindow(app.id);
  };

  return (
    <nav
      aria-label="Application Dock"
      className="fixed bottom-3 left-1/2 z-[920] hidden -translate-x-1/2 select-none md:block"
    >
      <div
        onPointerMove={(e) => mouseX.set(e.clientX)}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="rounded-dock border-glass-highlight bg-dock shadow-dock flex h-[72px] items-end gap-2.5 border px-3 pt-2 pb-1.5 backdrop-blur-2xl"
      >
        {DOCK_APPS.map((app) => {
          const isArchiveActive =
            app.id === "trash" &&
            windows.finder.isOpen &&
            windows.finder.data?.kind === "finder-location" &&
            windows.finder.data.location === "archive";

          const isActive =
            app.id === "trash"
              ? isArchiveActive
              : Boolean(windows[app.id]?.isOpen);

          return (
            <DockIconItem
              key={app.id}
              app={app}
              mouseX={mouseX}
              isActive={isActive}
              onActivate={() => handleActivate(app)}
            />
          );
        })}
      </div>
    </nav>
  );
}
