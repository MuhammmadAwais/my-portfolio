"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/features/window-manager/store/use-window-store";
import type { AppWindowId } from "@/types";

/** Critically damped Apple UI spring (no overshoot). */
export const APPLE_SPRING = {
  type: "spring",
  bounce: 0,
  duration: 0.34,
} as const;

/** Momentum spring reserved for velocity gestures (Dock magnification, iOS sheets). */
export const MOMENTUM_SPRING = {
  type: "spring",
  bounce: 0.18,
  duration: 0.38,
} as const;

const MENU_BAR_HEIGHT = 36;
const MIN_VISIBLE_HANDLE = 120;

interface DragSession {
  pointerId: number;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
}

export interface WindowFrameProps {
  id: AppWindowId;
  children: React.ReactNode;
  headerContent?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  showTitle?: boolean;
}

/**
 * Reusable macOS Sequoia Liquid-Glass window chrome with 1:1 pointer-captured
 * dragging, focus z-index promotion, traffic lights, and reduced-motion support.
 */
export function WindowFrame({
  id,
  children,
  headerContent,
  className,
  bodyClassName,
  showTitle = true,
}: WindowFrameProps) {
  const win = useWindowStore((s) => s.windows[id]);
  const isFocused = useWindowStore((s) => s.activeWindowId === id);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const toggleMaximize = useWindowStore((s) => s.toggleMaximize);
  const focusWindow = useWindowStore((s) => s.focusWindow);
  const updatePosition = useWindowStore((s) => s.updatePosition);

  const prefersReducedMotion = useReducedMotion();
  const dragRef = useRef<DragSession | null>(null);

  const mvX = useMotionValue(win.position.x);
  const mvY = useMotionValue(win.position.y);

  useEffect(() => {
    if (dragRef.current) return;
    mvX.set(win.isMaximized ? 0 : win.position.x);
    mvY.set(win.isMaximized ? 0 : win.position.y);
  }, [win.isMaximized, win.position.x, win.position.y, mvX, mvY]);

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (win.isMaximized || e.button !== 0) return;

    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, input, textarea, select, [data-no-drag]")) {
      return;
    }

    focusWindow(id);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: mvX.get(),
      originY: mvY.get(),
    };
  };

  const handleTitlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const rawX = session.originX + (e.clientX - session.startClientX);
    const rawY = session.originY + (e.clientY - session.startClientY);

    const minX = -(win.size.width - MIN_VISIBLE_HANDLE);
    const maxX = Math.max(0, window.innerWidth - MIN_VISIBLE_HANDLE);
    const minY = MENU_BAR_HEIGHT;
    const maxY = Math.max(MENU_BAR_HEIGHT, window.innerHeight - 48);

    mvX.set(Math.min(maxX, Math.max(minX, rawX)));
    mvY.set(Math.min(maxY, Math.max(minY, rawY)));
  };

  const finishDrag = (e: React.PointerEvent<HTMLElement>) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    updatePosition(id, { x: mvX.get(), y: mvY.get() });
  };

  const isVisible = win.isOpen && !win.isMinimized;

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.section
          key={id}
          role="dialog"
          aria-label={win.title}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.96, y: 10 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.96, y: 8 }
          }
          transition={prefersReducedMotion ? { duration: 0.16 } : APPLE_SPRING}
          onPointerDownCapture={() => focusWindow(id)}
          style={{
            x: mvX,
            y: mvY,
            zIndex: win.zIndex,
            width: win.isMaximized ? undefined : win.size.width,
            height: win.isMaximized ? undefined : win.size.height,
          }}
          className={cn(
            "bg-window text-text-primary flex flex-col overflow-hidden border backdrop-blur-2xl will-change-transform",
            win.isMaximized
              ? "fixed inset-x-0 top-9 bottom-0 rounded-none border-x-0 border-b-0"
              : "rounded-window fixed top-0 left-0 max-h-[calc(100dvh-3rem)] max-w-[calc(100vw-1rem)]",
            isFocused
              ? "border-glass-highlight shadow-window-focused"
              : "border-glass-border shadow-window",
            className
          )}
        >
          <header
            onPointerDown={handleTitlePointerDown}
            onPointerMove={handleTitlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onDoubleClick={() => toggleMaximize(id)}
            className={cn(
              "bg-window-header border-divider flex h-10 shrink-0 items-center justify-between border-b px-3.5 select-none",
              win.isMaximized
                ? "cursor-default"
                : "cursor-grab active:cursor-grabbing"
            )}
          >
            <div
              className="group/lights flex items-center gap-2"
              data-no-drag
              role="group"
              aria-label={`${win.title} window controls`}
            >
              <button
                type="button"
                onClick={() => closeWindow(id)}
                aria-label={`Close ${win.title}`}
                className="bg-traffic-close text-canvas/85 focus-visible:outline-ring relative flex size-3 items-center justify-center rounded-full transition-transform duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95"
              >
                <svg
                  viewBox="0 0 8 8"
                  className="size-2 opacity-0 transition-opacity duration-100 group-hover/lights:opacity-100"
                  aria-hidden="true"
                >
                  <path
                    d="M1.75 1.75L6.25 6.25M6.25 1.75L1.75 6.25"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => minimizeWindow(id)}
                aria-label={`Minimize ${win.title}`}
                className="bg-traffic-minimize text-canvas/85 focus-visible:outline-ring relative flex size-3 items-center justify-center rounded-full transition-transform duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95"
              >
                <svg
                  viewBox="0 0 8 8"
                  className="size-2 opacity-0 transition-opacity duration-100 group-hover/lights:opacity-100"
                  aria-hidden="true"
                >
                  <path
                    d="M1.5 4H6.5"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => toggleMaximize(id)}
                aria-label={
                  win.isMaximized
                    ? `Restore ${win.title}`
                    : `Maximize ${win.title}`
                }
                className="bg-traffic-maximize text-canvas/85 focus-visible:outline-ring relative flex size-3 items-center justify-center rounded-full transition-transform duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95"
              >
                <svg
                  viewBox="0 0 8 8"
                  className="size-2 opacity-0 transition-opacity duration-100 group-hover/lights:opacity-100"
                  aria-hidden="true"
                >
                  <path
                    d="M4 1.5V6.5M1.5 4H6.5"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {headerContent ? (
              <div className="mx-0 ml-3 flex min-w-0 flex-1 items-center">
                {headerContent}
              </div>
            ) : (
              <>
                {showTitle ? (
                  <h2 className="text-text-secondary truncate px-3 text-[13px] font-semibold tracking-[-0.005em]">
                    {win.title}
                  </h2>
                ) : (
                  <span />
                )}
                <div className="w-13 shrink-0" aria-hidden="true" />
              </>
            )}
          </header>

          <div
            className={cn(
              "min-h-0 flex-1 overflow-x-hidden overflow-y-auto",
              bodyClassName
            )}
          >
            {children}
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
