"use client";

import * as React from "react";
import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface MobileMenuNavItem {
  id: string;
  label: string;
  href: string;
  active?: boolean;
}

export interface FullscreenMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: readonly MobileMenuNavItem[];
  /** Breakpoint class that hides the overlay on desktop (e.g. "md:hidden" or "lg:hidden"). */
  hideAtClass?: string;
  /** Matches either Editorial (`bg-editorial-bg`) or Case Study (`bg-showcase-bg`) surface tokens. */
  surface?: "editorial" | "showcase";
  /** Optional eyebrow / back link rendered quietly above the primary centered links. */
  topLink?: { label: string; href: string };
  /** Primary CTA slot rendered beneath the centered navigation list. */
  primaryAction?: React.ReactNode;
  /** Quiet footer metadata / utility actions pinned at the bottom of the fullscreen menu. */
  footer?: React.ReactNode;
}

/**
 * Classic Fullscreen Architectural Mobile Navigation Modal inspired by
 * `Integri-Landing/Header.jsx` + `HamburgerMenu`:
 * - Full-viewport (`100dvh`) takeover beneath the fixed `z-50` top bar
 * - Concentric hairline rings + crisp vertical framing side-lines (`SideLines`)
 * - Centered monumental navigation typography with staggered `motion/react` reveal,
 *   body scroll lock, and `Escape` dismissal
 */
export function FullscreenMobileMenu({
  isOpen,
  onClose,
  items,
  hideAtClass = "md:hidden",
  surface = "editorial",
  topLink,
  primaryAction,
  footer,
}: FullscreenMobileMenuProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const bgClass = surface === "showcase" ? "bg-showcase-bg" : "bg-editorial-bg";
  const ringBorderClass =
    surface === "showcase"
      ? "border-showcase-border"
      : "border-editorial-elevated/80";
  const lineBgClass =
    surface === "showcase" ? "bg-showcase-border" : "bg-editorial-elevated/80";
  const inkClass =
    surface === "showcase" ? "text-showcase-ink" : "text-editorial-text";
  const mutedInkClass =
    surface === "showcase"
      ? "text-showcase-ink-secondary hover:text-showcase-ink"
      : "text-editorial-text-600 hover:text-editorial-text";
  const accentClass =
    surface === "showcase"
      ? "text-showcase-accent"
      : "text-editorial-accent-bright";

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "fixed inset-0 z-40 flex flex-col overflow-hidden overscroll-none pt-24 pb-8",
            bgClass,
            hideAtClass
          )}
        >
          {/* Classic Architectural Backdrop Geometry (Integri-Landing Rings + SideLines) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {/* Concentric Hairline Rings */}
            <div
              className={cn(
                "absolute top-1/2 left-1/2 aspect-square w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-55",
                ringBorderClass
              )}
            >
              <div
                className={cn(
                  "absolute top-1/2 left-1/2 aspect-square w-[29rem] -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-70",
                  ringBorderClass
                )}
              />
              <div
                className={cn(
                  "absolute top-1/2 left-1/2 aspect-square w-[17.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-85",
                  ringBorderClass
                )}
              />
            </div>

            {/* Architectural Vertical Framing Side-Lines */}
            <div
              className={cn("absolute top-0 left-5 h-full w-px", lineBgClass)}
            />
            <div
              className={cn("absolute top-0 right-5 h-full w-px", lineBgClass)}
            />

            {/* Subtle Petrol Studio Accent Dots */}
            <span className="bg-editorial-accent/35 dark:bg-editorial-accent-bright/40 absolute top-[18%] left-12 size-2 rounded-full" />
            <span className="bg-editorial-accent/25 dark:bg-editorial-accent-bright/30 absolute top-[34%] right-12 size-2.5 rounded-full" />
            <span className="bg-editorial-accent/20 dark:bg-editorial-accent-bright/25 absolute bottom-[22%] left-10 size-3 rounded-full" />
          </div>

          {/* Centered Monumental Navigation List */}
          <nav
            aria-label="Primary mobile navigation"
            className="relative z-10 flex flex-1 flex-col items-center justify-center overflow-y-auto px-8 text-center"
          >
            {topLink ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.03 }}
                className="mb-5"
              >
                <Link
                  href={topLink.href}
                  onClick={onClose}
                  className={cn(
                    "font-mono text-xs font-medium tracking-[0.18em] uppercase transition-colors",
                    accentClass
                  )}
                >
                  {topLink.label}
                </Link>
              </motion.div>
            ) : null}

            <ul className="flex flex-col items-center gap-1.5">
              {items.map((item, idx) => {
                const isRoute = item.href.startsWith("/");
                const linkClass = cn(
                  "inline-block px-6 py-3 font-sans text-2xl font-medium tracking-[-0.025em] transition-colors sm:text-3xl",
                  item.active ? inkClass : mutedInkClass
                );

                return (
                  <motion.li
                    key={item.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.05 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {isRoute ? (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={linkClass}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={onClose}
                        className={linkClass}
                      >
                        {item.label}
                      </a>
                    )}
                  </motion.li>
                );
              })}
            </ul>

            {primaryAction ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: 0.08 + items.length * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-9 flex w-full max-w-xs flex-col items-center gap-3"
              >
                {primaryAction}
              </motion.div>
            ) : null}
          </nav>

          {/* Quiet Bottom Metadata Strip */}
          {footer ? (
            <div className="relative z-10 px-10 text-center">{footer}</div>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
