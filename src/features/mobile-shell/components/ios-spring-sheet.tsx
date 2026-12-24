"use client";

import * as React from "react";
import { useEffect } from "react";
import {
  AnimatePresence,
  domMax,
  LazyMotion,
  m,
  useReducedMotion,
} from "motion/react";
import {
  IosHomeIndicator,
  IosStatusBar,
} from "@/features/mobile-shell/components/ios-ui";

const IOS_PUSH_SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 38,
  mass: 0.9,
} as const;

export interface IosSpringSheetProps {
  open: boolean;
  title: string;
  time: string;
  onClose: () => void;
  onOpenControlCenter?: () => void;
  disableDragDismiss?: boolean;
  children: React.ReactNode;
}

/**
 * Full-screen iOS push page: status bar (with Control Center trigger) +
 * app content slide in from the right with an interruptible spring,
 * swipe-right to go back (disabled when a full-screen viewer is active),
 * home indicator, and reduced-motion fallback.
 */
export function IosSpringSheet({
  open,
  title,
  time,
  onClose,
  onOpenControlCenter,
  disableDragDismiss = false,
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

  return (
    <LazyMotion features={domMax} strict>
      <AnimatePresence>
        {open ? (
          <m.section
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              prefersReducedMotion ? { duration: 0.16 } : IOS_PUSH_SPRING
            }
            drag={prefersReducedMotion || disableDragDismiss ? false : "x"}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.5 }}
            onDragEnd={(_e, info) => {
              if (disableDragDismiss) return;
              if (info.offset.x > 110 || info.velocity.x > 520) onClose();
            }}
            className="bg-window-solid text-text-primary fixed inset-0 z-[945] flex flex-col overflow-hidden"
          >
            <IosStatusBar
              time={time}
              onOpenControlCenter={onOpenControlCenter}
            />
            <div className="relative flex min-h-0 flex-1 flex-col">
              {children}
            </div>
            <IosHomeIndicator />
          </m.section>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
