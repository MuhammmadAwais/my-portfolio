"use client";

import * as React from "react";
import { useEffect } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { ChevronLeft } from "lucide-react";

const IOS_SHEET_SPRING = {
  type: "spring",
  stiffness: 340,
  damping: 32,
  mass: 0.9,
} as const;

export interface IosSpringSheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Interruptible iOS spring sheet with rubber-banding swipe-down velocity dismissal,
 * top grabber pill, `< Go back` navigation header, and reduced-motion fallback.
 */
export function IosSpringSheet({
  open,
  title,
  onClose,
  children,
}: IosSpringSheetProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y > 110 || info.velocity.y > 500) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[945] flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="bg-canvas/55 absolute inset-0 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.section
            initial={prefersReducedMotion ? { opacity: 0 } : { y: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: "100%" }}
            transition={
              prefersReducedMotion ? { duration: 0.16 } : IOS_SHEET_SPRING
            }
            drag={prefersReducedMotion ? false : "y"}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.35 }}
            onDragEnd={handleDragEnd}
            className="rounded-t-ios-sheet border-glass-highlight bg-window text-text-primary shadow-window-focused relative flex max-h-[88dvh] min-h-[78dvh] flex-col overflow-hidden border-x border-t backdrop-blur-2xl"
          >
            {/* Grabber Handle */}
            <div className="flex shrink-0 justify-center pt-2.5 pb-1">
              <span
                aria-hidden="true"
                className="bg-text-muted/50 h-1 w-10 rounded-full"
              />
            </div>

            {/* iOS Navigation Header */}
            <header className="border-divider flex h-11 shrink-0 items-center justify-between border-b px-3">
              <button
                type="button"
                onClick={onClose}
                className="text-os-accent focus-visible:outline-ring inline-flex items-center gap-0.5 rounded-lg px-1.5 py-1 text-sm font-medium focus-visible:outline-2"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
                <span>Go back</span>
              </button>

              <h2 className="text-text-primary truncate text-sm font-semibold">
                {title}
              </h2>

              <span className="w-16 shrink-0" aria-hidden="true" />
            </header>

            <div className="bg-window-solid/80 min-h-0 flex-1 overflow-y-auto p-4">
              {children}
            </div>
          </motion.section>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
