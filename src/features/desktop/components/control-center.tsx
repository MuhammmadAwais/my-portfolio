"use client";

import * as React from "react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import {
  Check,
  Monitor,
  Moon,
  ScrollText,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { WALLPAPERS } from "@/config/portfolio-data";
import { APPLE_SPRING, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

const subscribeNoop = () => () => {};

export interface ControlCenterProps {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

/**
 * Anchored macOS Control Center glass popover for appearance, view mode,
 * wallpaper selection, and subtle UI sound toggling.
 */
export function ControlCenter({
  open,
  onClose,
  triggerRef,
}: ControlCenterProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const { resolvedTheme, setTheme } = useTheme();
  const viewMode = useWindowStore((s) => s.viewMode);
  const wallpaperId = useWindowStore((s) => s.wallpaperId);
  const soundEnabled = useWindowStore((s) => s.soundEnabled);
  const setViewMode = useWindowStore((s) => s.setViewMode);
  const setWallpaper = useWindowStore((s) => s.setWallpaper);
  const toggleSound = useWindowStore((s) => s.toggleSound);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      onClose();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [open, onClose, triggerRef]);

  const currentTheme = mounted ? (resolvedTheme ?? "dark") : "dark";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          data-control-center
          role="dialog"
          aria-label="Control Center"
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.95, y: -6 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.95, y: -4 }
          }
          transition={prefersReducedMotion ? { duration: 0.14 } : APPLE_SPRING}
          className="rounded-widget macos-popover-vibrancy border-glass-border bg-surface/88 dark:bg-window/88 text-text-primary shadow-window-focused fixed top-11 right-3 z-[950] w-76 origin-top-right space-y-3.5 border p-3.5 backdrop-blur-3xl backdrop-saturate-200"
        >
          <div>
            <p className="text-text-muted mb-2 px-0.5 text-[11px] font-semibold tracking-wider uppercase">
              Appearance
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme("light")}
                aria-pressed={currentTheme === "light"}
                className={cn(
                  "focus-visible:outline-ring flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2",
                  currentTheme === "light"
                    ? "border-os-accent bg-os-accent text-os-accent-foreground"
                    : "border-divider bg-surface-muted/70 text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                )}
              >
                <span className="flex items-center gap-2">
                  <Sun className="size-3.5" aria-hidden="true" />
                  Light
                </span>
                {currentTheme === "light" ? (
                  <Check className="size-3.5" aria-hidden="true" />
                ) : null}
              </button>

              <button
                type="button"
                onClick={() => setTheme("dark")}
                aria-pressed={currentTheme === "dark"}
                className={cn(
                  "focus-visible:outline-ring flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2",
                  currentTheme === "dark"
                    ? "border-os-accent bg-os-accent text-os-accent-foreground"
                    : "border-divider bg-surface-muted/70 text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                )}
              >
                <span className="flex items-center gap-2">
                  <Moon className="size-3.5" aria-hidden="true" />
                  Dark
                </span>
                {currentTheme === "dark" ? (
                  <Check className="size-3.5" aria-hidden="true" />
                ) : null}
              </button>
            </div>
          </div>

          <div>
            <p className="text-text-muted mb-2 px-0.5 text-[11px] font-semibold tracking-wider uppercase">
              Experience Mode
            </p>
            <div className="border-divider bg-surface-muted/65 grid grid-cols-2 gap-1 rounded-xl border p-1">
              <button
                type="button"
                onClick={() => setViewMode("os")}
                aria-pressed={viewMode === "os"}
                className={cn(
                  "focus-visible:outline-ring flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2",
                  viewMode === "os"
                    ? "bg-surface-elevated text-text-primary shadow-window"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                macOS
              </button>

              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                aria-pressed={viewMode === "editorial"}
                className={cn(
                  "focus-visible:outline-ring flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2",
                  viewMode === "editorial"
                    ? "bg-surface-elevated text-text-primary shadow-window"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <ScrollText className="size-3.5" aria-hidden="true" />
                Editorial
              </button>
            </div>
          </div>

          <div>
            <p className="text-text-muted mb-2 px-0.5 text-[11px] font-semibold tracking-wider uppercase">
              Wallpaper
            </p>
            <div className="macos-scroll-subtle max-h-60 [scrollbar-width:none] space-y-1.5 overflow-y-auto [&::-webkit-scrollbar]:hidden">
              {WALLPAPERS.map((wp) => {
                const isActive = wallpaperId === wp.id;
                const isDynamic = "lightImage" in wp && Boolean(wp.lightImage);
                const thumbSrc =
                  currentTheme === "light" &&
                  "lightImage" in wp &&
                  wp.lightImage
                    ? wp.lightImage
                    : wp.previewImage;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setWallpaper(wp.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "focus-visible:outline-ring flex w-full items-center gap-2.5 rounded-xl border p-1.5 text-left transition-colors focus-visible:outline-2",
                      isActive
                        ? "border-os-accent bg-os-accent-soft"
                        : "border-divider bg-surface-muted/55 hover:bg-surface-elevated/70"
                    )}
                  >
                    <Image
                      src={thumbSrc}
                      alt=""
                      width={36}
                      height={24}
                      className="border-divider h-6 w-9 shrink-0 rounded-md border object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="text-text-primary block truncate text-xs font-medium">
                        {wp.label}
                      </span>
                      {isDynamic ? (
                        <span className="text-text-muted block text-[10px]">
                          Dynamic
                        </span>
                      ) : null}
                    </span>
                    {isActive ? (
                      <Check
                        className="text-os-accent mr-1 size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={soundEnabled}
            onClick={toggleSound}
            className="border-divider bg-surface-muted/65 hover:bg-surface-elevated/75 focus-visible:outline-ring flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2"
          >
            <span className="flex items-center gap-2">
              {soundEnabled ? (
                <Volume2 className="text-os-accent size-4" aria-hidden="true" />
              ) : (
                <VolumeX
                  className="text-text-muted size-4"
                  aria-hidden="true"
                />
              )}
              UI Sound FX
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
                soundEnabled ? "bg-os-accent" : "bg-text-muted/30"
              )}
            >
              <span
                className={cn(
                  "bg-os-accent-foreground shadow-window inline-block size-3.5 rounded-full transition-transform",
                  soundEnabled ? "translate-x-4.5" : "translate-x-1"
                )}
              />
            </span>
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
