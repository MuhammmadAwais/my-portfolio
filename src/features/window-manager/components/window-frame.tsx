"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  animate,
  domAnimation,
  LazyMotion,
  m,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/features/window-manager/store/use-window-store";
import type { AppWindowId, WindowSize } from "@/types";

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
const EDGE_MARGIN = 8;

const WINDOW_MIN_SIZES: Record<AppWindowId, WindowSize> = {
  finder: { width: 560, height: 380 },
  safari: { width: 520, height: 380 },
  casestudy: { width: 560, height: 420 },
  contact: { width: 520, height: 420 },
  photos: { width: 520, height: 380 },
  resume: { width: 420, height: 420 },
  terminal: { width: 440, height: 300 },
  about: { width: 420, height: 340 },
  imgfile: { width: 360, height: 280 },
  txtfile: { width: 360, height: 260 },
};

type ResizeDirection = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

interface DragSession {
  pointerId: number;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
}

interface ResizeSession {
  pointerId: number;
  direction: ResizeDirection;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  originW: number;
  originH: number;
}

interface ResizeHandleDef {
  dir: ResizeDirection;
  className: string;
}

const RESIZE_HANDLES: readonly ResizeHandleDef[] = [
  {
    dir: "n",
    className: "top-0 left-3 right-3 h-1.5 cursor-ns-resize z-30",
  },
  {
    dir: "s",
    className: "bottom-0 left-3 right-3 h-1.5 cursor-ns-resize z-30",
  },
  {
    dir: "e",
    className: "right-0 top-3 bottom-3 w-1.5 cursor-ew-resize z-30",
  },
  {
    dir: "w",
    className: "left-0 top-3 bottom-3 w-1.5 cursor-ew-resize z-30",
  },
  {
    dir: "nw",
    className: "top-0 left-0 size-3.5 cursor-nwse-resize z-40",
  },
  {
    dir: "ne",
    className: "top-0 right-0 size-3.5 cursor-nesw-resize z-40",
  },
  {
    dir: "sw",
    className: "bottom-0 left-0 size-3.5 cursor-nesw-resize z-40",
  },
  {
    dir: "se",
    className: "bottom-0 right-0 size-3.5 cursor-nwse-resize z-40",
  },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getFullscreenBounds(): {
  x: number;
  y: number;
  width: number;
  height: number;
} {
  if (typeof window === "undefined") {
    return { x: 0, y: MENU_BAR_HEIGHT, width: 1280, height: 760 };
  }
  return {
    x: 0,
    y: MENU_BAR_HEIGHT,
    width: window.innerWidth,
    height: Math.max(260, window.innerHeight - MENU_BAR_HEIGHT),
  };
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
 * title-bar dragging, full 8-direction 60fps edge/corner resizing, smooth
 * Apple-spring windowed fullscreen (preserving per-app preference across
 * close/reopen & reloads), diagonal ⤢/⤡ green traffic-light glyphs, and
 * reduced-motion support.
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
  const updateBounds = useWindowStore((s) => s.updateBounds);

  const prefersReducedMotion = useReducedMotion();
  const dragRef = useRef<DragSession | null>(null);
  const resizeRef = useRef<ResizeSession | null>(null);
  const prevVisibleRef = useRef<boolean>(false);
  const prevMaximizedRef = useRef<boolean>(win.isMaximized);

  const isVisible = win.isOpen && !win.isMinimized;

  const mvX = useMotionValue(win.position.x);
  const mvY = useMotionValue(Math.max(MENU_BAR_HEIGHT + 8, win.position.y));
  const mvW = useMotionValue(win.size.width);
  const mvH = useMotionValue(win.size.height);

  // Sync window geometry cleanly: instant when opening directly into saved state,
  // smooth Apple spring when toggling windowed <-> windowed fullscreen live.
  useEffect(() => {
    if (dragRef.current || resizeRef.current) return;

    const wasVisible = prevVisibleRef.current;
    const wasMaximized = prevMaximizedRef.current;
    prevVisibleRef.current = isVisible;
    prevMaximizedRef.current = win.isMaximized;

    const target = win.isMaximized
      ? getFullscreenBounds()
      : {
          x: win.position.x,
          y: Math.max(MENU_BAR_HEIGHT + 8, win.position.y),
          width: win.size.width,
          height: win.size.height,
        };

    const shouldSpring =
      wasVisible &&
      isVisible &&
      wasMaximized !== win.isMaximized &&
      !prefersReducedMotion;

    if (!shouldSpring) {
      mvX.set(target.x);
      mvY.set(target.y);
      mvW.set(target.width);
      mvH.set(target.height);
      return;
    }

    const controls = [
      animate(mvX, target.x, APPLE_SPRING),
      animate(mvY, target.y, APPLE_SPRING),
      animate(mvW, target.width, APPLE_SPRING),
      animate(mvH, target.height, APPLE_SPRING),
    ];

    return () => {
      controls.forEach((c) => c.stop());
    };
  }, [
    isVisible,
    win.isMaximized,
    win.position.x,
    win.position.y,
    win.size.width,
    win.size.height,
    prefersReducedMotion,
    mvX,
    mvY,
    mvW,
    mvH,
  ]);

  // Keep windowed fullscreen locked 1:1 to browser viewport when resized
  useEffect(() => {
    if (!isVisible || !win.isMaximized) return;

    const handleResize = () => {
      const bounds = getFullscreenBounds();
      mvX.set(bounds.x);
      mvY.set(bounds.y);
      mvW.set(bounds.width);
      mvH.set(bounds.height);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isVisible, win.isMaximized, mvX, mvY, mvW, mvH]);

  // Native macOS Ctrl+Cmd+F / Alt+Enter shortcut to toggle windowed fullscreen on focused window
  useEffect(() => {
    if (!isVisible || !isFocused) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const isMacToggle = e.metaKey && e.ctrlKey && e.key.toLowerCase() === "f";
      const isAltEnter = e.altKey && e.key === "Enter";
      if (!isMacToggle && !isAltEnter) return;
      e.preventDefault();
      toggleMaximize(id);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, isFocused, id, toggleMaximize]);

  /* ── Title Bar 1:1 Dragging ───────────────────────────────────────────── */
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

    const minX = -(mvW.get() - MIN_VISIBLE_HANDLE);
    const maxX = Math.max(0, window.innerWidth - MIN_VISIBLE_HANDLE);
    const minY = MENU_BAR_HEIGHT;
    const maxY = Math.max(MENU_BAR_HEIGHT, window.innerHeight - 48);

    mvX.set(clamp(rawX, minX, maxX));
    mvY.set(clamp(rawY, minY, maxY));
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

  /* ── 8-Direction 60fps Edge & Corner Resizing ─────────────────────────── */
  const handleResizePointerDown =
    (direction: ResizeDirection) => (e: React.PointerEvent<HTMLDivElement>) => {
      if (win.isMaximized || e.button !== 0) return;
      e.stopPropagation();
      e.preventDefault();

      focusWindow(id);
      e.currentTarget.setPointerCapture(e.pointerId);
      resizeRef.current = {
        pointerId: e.pointerId,
        direction,
        startClientX: e.clientX,
        startClientY: e.clientY,
        originX: mvX.get(),
        originY: mvY.get(),
        originW: mvW.get(),
        originH: mvH.get(),
      };
    };

  const handleResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = resizeRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const dx = e.clientX - session.startClientX;
    const dy = e.clientY - session.startClientY;
    const { width: minW, height: minH } = WINDOW_MIN_SIZES[id];

    const maxViewportW = Math.max(minW, window.innerWidth - EDGE_MARGIN * 2);
    const maxViewportH = Math.max(
      minH,
      window.innerHeight - MENU_BAR_HEIGHT - EDGE_MARGIN * 2
    );

    let nextX = session.originX;
    let nextY = session.originY;
    let nextW = session.originW;
    let nextH = session.originH;

    if (session.direction.includes("e")) {
      const maxRightW = Math.min(
        maxViewportW,
        Math.max(minW, window.innerWidth - session.originX - EDGE_MARGIN)
      );
      nextW = clamp(session.originW + dx, minW, maxRightW);
    } else if (session.direction.includes("w")) {
      const rightEdge = session.originX + session.originW;
      const maxLeftW = Math.min(
        maxViewportW,
        Math.max(minW, rightEdge - EDGE_MARGIN)
      );
      nextW = clamp(session.originW - dx, minW, maxLeftW);
      nextX = rightEdge - nextW;
    }

    if (session.direction.includes("s")) {
      const maxBottomH = Math.min(
        maxViewportH,
        Math.max(minH, window.innerHeight - session.originY - EDGE_MARGIN)
      );
      nextH = clamp(session.originH + dy, minH, maxBottomH);
    } else if (session.direction.includes("n")) {
      const bottomEdge = session.originY + session.originH;
      const maxTopH = Math.min(
        maxViewportH,
        Math.max(minH, bottomEdge - MENU_BAR_HEIGHT)
      );
      nextH = clamp(session.originH - dy, minH, maxTopH);
      nextY = bottomEdge - nextH;
    }

    mvX.set(nextX);
    mvY.set(nextY);
    mvW.set(nextW);
    mvH.set(nextH);
  };

  const finishResize = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = resizeRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    resizeRef.current = null;
    updateBounds(
      id,
      { x: mvX.get(), y: mvY.get() },
      { width: mvW.get(), height: mvH.get() }
    );
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {isVisible ? (
          <m.section
            key={id}
            role="dialog"
            aria-label={win.title}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            animate={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            transition={
              prefersReducedMotion ? { duration: 0.16 } : APPLE_SPRING
            }
            onPointerDownCapture={() => focusWindow(id)}
            style={{
              x: mvX,
              y: mvY,
              zIndex: win.zIndex,
              width: mvW,
              height: mvH,
            }}
            className={cn(
              "bg-window text-text-primary fixed top-0 left-0 flex flex-col overflow-hidden border backdrop-blur-2xl transition-[border-radius] duration-200 will-change-transform",
              win.isMaximized
                ? "rounded-none border-x-0 border-b-0"
                : "rounded-window",
              isFocused
                ? "border-glass-highlight shadow-window-focused"
                : "border-glass-border shadow-window",
              className
            )}
          >
            {/* 8-Direction Invisible macOS Resize Handles (Windowed Mode Only) */}
            {!win.isMaximized
              ? RESIZE_HANDLES.map((handle) => (
                  <div
                    key={handle.dir}
                    aria-hidden="true"
                    data-no-drag
                    onPointerDown={handleResizePointerDown(handle.dir)}
                    onPointerMove={handleResizePointerMove}
                    onPointerUp={finishResize}
                    onPointerCancel={finishResize}
                    className={cn("absolute touch-none", handle.className)}
                  />
                ))
              : null}

            <header
              onPointerDown={handleTitlePointerDown}
              onPointerMove={handleTitlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              onDoubleClick={(e) => {
                const target = e.target as HTMLElement | null;
                if (
                  target?.closest(
                    "button, a, input, textarea, select, [data-no-drag]"
                  )
                ) {
                  return;
                }
                toggleMaximize(id);
              }}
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
                      ? `Exit Fullscreen ${win.title}`
                      : `Enter Fullscreen ${win.title}`
                  }
                  title={
                    win.isMaximized ? "Exit Fullscreen" : "Enter Fullscreen"
                  }
                  className="bg-traffic-maximize text-canvas/85 focus-visible:outline-ring relative flex size-3 items-center justify-center rounded-full transition-transform duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95"
                >
                  {win.isMaximized ? (
                    /* Authentic macOS Exit Fullscreen Inward Diagonal Arrows */
                    <svg
                      viewBox="0 0 8 8"
                      className="size-2 opacity-0 transition-opacity duration-100 group-hover/lights:opacity-100"
                      aria-hidden="true"
                    >
                      <path
                        d="M1.2 3.8H3.8V1.2M6.8 4.2H4.2V6.8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    /* Authentic macOS Enter Fullscreen Outward Diagonal Arrows */
                    <svg
                      viewBox="0 0 8 8"
                      className="size-2 opacity-0 transition-opacity duration-100 group-hover/lights:opacity-100"
                      aria-hidden="true"
                    >
                      <path
                        d="M1.6 4.4V1.6H4.4M6.4 3.6V6.4H3.6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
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
                "min-h-0 flex-1 overflow-x-hidden overflow-y-auto [contain:layout_style]",
                bodyClassName
              )}
            >
              {children}
            </div>
          </m.section>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
