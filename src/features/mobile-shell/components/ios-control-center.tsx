"use client";

import * as React from "react";
import { useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useReducedMotion,
} from "motion/react";
import { useTheme } from "next-themes";
import {
  Check,
  Moon,
  Play,
  ScrollText,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { WALLPAPERS } from "@/config/portfolio-data";
import { APPLE_SPRING, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

const subscribeNoop = () => () => {};

export type MobileWallpaperChoice = "ios" | (typeof WALLPAPERS)[number]["id"];

export type MobileWallpaperSelection =
  | { id: "ios" }
  | {
      id: (typeof WALLPAPERS)[number]["id"];
      previewImage: string;
      lightImage?: string;
    };

export interface IosControlCenterProps {
  open: boolean;
  mobileWallpaper: MobileWallpaperChoice;
  onSelectMobileWallpaper: (selection: MobileWallpaperSelection) => void;
  onOpenShowreel: () => void;
  onClose: () => void;
}

/**
 * Authentic iOS pull-down Control Center sheet:
 * Light/Dark Appearance tiles, macOS/Editorial switcher, Quick Showreel,
 * UI Sound FX toggle, and live Wallpaper picker (defaulting to iOS Classic).
 */
export function IosControlCenter({
  open,
  mobileWallpaper,
  onSelectMobileWallpaper,
  onOpenShowreel,
  onClose,
}: IosControlCenterProps) {
  const prefersReducedMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const soundEnabled = useWindowStore((s) => s.soundEnabled);
  const toggleSound = useWindowStore((s) => s.toggleSound);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [open, onClose]);

  const isDark = mounted ? (resolvedTheme ?? "dark") === "dark" : true;

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {open ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="iOS Control Center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="bg-foreground/35 dark:bg-canvas/55 fixed inset-0 z-[975] flex flex-col justify-start p-3 pt-12 backdrop-blur-2xl"
          >
            <m.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -24, scale: 0.96 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -18, scale: 0.97 }
              }
              transition={
                prefersReducedMotion ? { duration: 0.14 } : APPLE_SPRING
              }
              onClick={(e) => e.stopPropagation()}
              className="macos-popover-vibrancy border-glass-border bg-surface/92 dark:bg-window/90 text-text-primary shadow-window-focused mx-auto w-full max-w-[384px] space-y-3.5 rounded-[28px] border p-4 backdrop-blur-3xl backdrop-saturate-200"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-1">
                <span className="text-text-muted text-[11px] font-semibold tracking-[0.14em] uppercase">
                  Control Center
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Control Center"
                  className="bg-surface-muted text-text-secondary hover:text-text-primary focus-visible:outline-ring flex size-7 items-center justify-center rounded-full focus-visible:outline-2 active:scale-95"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              {/* Appearance Tiles */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  aria-pressed={!isDark}
                  className={cn(
                    "focus-visible:outline-ring flex items-center justify-between rounded-[18px] border px-3.5 py-3 text-left text-[13px] font-semibold transition-colors focus-visible:outline-2 active:scale-[0.98]",
                    !isDark
                      ? "border-os-accent bg-os-accent text-os-accent-foreground"
                      : "border-divider bg-surface-muted/80 text-text-primary"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Sun className="size-4" aria-hidden="true" />
                    Light
                  </span>
                  {!isDark ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : null}
                </button>

                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  aria-pressed={isDark}
                  className={cn(
                    "focus-visible:outline-ring flex items-center justify-between rounded-[18px] border px-3.5 py-3 text-left text-[13px] font-semibold transition-colors focus-visible:outline-2 active:scale-[0.98]",
                    isDark
                      ? "border-os-accent bg-os-accent text-os-accent-foreground"
                      : "border-divider bg-surface-muted/80 text-text-primary"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Moon className="size-4" aria-hidden="true" />
                    Dark
                  </span>
                  {isDark ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : null}
                </button>
              </div>

              {/* Experience Mode + Quick Actions */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    router.push("/");
                  }}
                  className="border-divider bg-surface-muted/80 text-text-primary focus-visible:outline-ring flex items-center gap-2.5 rounded-[18px] border px-3.5 py-3 text-left focus-visible:outline-2 active:scale-[0.98]"
                >
                  <span className="bg-os-accent/15 text-os-accent flex size-8 shrink-0 items-center justify-center rounded-full">
                    <ScrollText className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] font-semibold">
                      Portfolio
                    </span>
                    <span className="text-text-muted block truncate text-[10.5px]">
                      Switch View
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenShowreel();
                  }}
                  className="border-divider bg-surface-muted/80 text-text-primary focus-visible:outline-ring flex items-center gap-2.5 rounded-[18px] border px-3.5 py-3 text-left focus-visible:outline-2 active:scale-[0.98]"
                >
                  <span className="bg-os-danger/15 text-os-danger flex size-8 shrink-0 items-center justify-center rounded-full">
                    <Play
                      className="ml-0.5 size-4 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] font-semibold">
                      Showreel
                    </span>
                    <span className="text-text-muted block truncate text-[10.5px]">
                      Watch 0:40
                    </span>
                  </span>
                </button>
              </div>

              {/* Dynamic Wallpaper Picker */}
              <div>
                <p className="text-text-muted mb-2 px-1 text-[11px] font-semibold tracking-wider uppercase">
                  Wallpaper
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectMobileWallpaper({ id: "ios" })}
                    aria-pressed={mobileWallpaper === "ios"}
                    className={cn(
                      "focus-visible:outline-ring flex items-center gap-2 rounded-[14px] border p-1.5 text-left transition-colors focus-visible:outline-2 active:scale-[0.98]",
                      mobileWallpaper === "ios"
                        ? "border-os-accent bg-os-accent-soft"
                        : "border-divider bg-surface-muted/70"
                    )}
                  >
                    <Image
                      src="/assets/ios/home-wallpaper.webp"
                      alt=""
                      width={36}
                      height={24}
                      className="border-divider h-7 w-9 shrink-0 rounded-[8px] border object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="text-text-primary block truncate text-[11.5px] font-medium">
                        iOS Classic
                      </span>
                    </span>
                  </button>

                  {WALLPAPERS.slice(0, 5).map((wp) => {
                    const isActive = mobileWallpaper === wp.id;
                    const thumbSrc =
                      !isDark && "lightImage" in wp && wp.lightImage
                        ? wp.lightImage
                        : wp.previewImage;
                    return (
                      <button
                        key={wp.id}
                        type="button"
                        onClick={() =>
                          onSelectMobileWallpaper({
                            id: wp.id,
                            previewImage: wp.previewImage,
                            lightImage:
                              "lightImage" in wp ? wp.lightImage : undefined,
                          })
                        }
                        aria-pressed={isActive}
                        className={cn(
                          "focus-visible:outline-ring flex items-center gap-2 rounded-[14px] border p-1.5 text-left transition-colors focus-visible:outline-2 active:scale-[0.98]",
                          isActive
                            ? "border-os-accent bg-os-accent-soft"
                            : "border-divider bg-surface-muted/70"
                        )}
                      >
                        <Image
                          src={thumbSrc}
                          alt=""
                          width={36}
                          height={24}
                          className="border-divider h-7 w-9 shrink-0 rounded-[8px] border object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="text-text-primary block truncate text-[11.5px] font-medium">
                            {wp.label}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sound FX Switch */}
              <button
                type="button"
                role="switch"
                aria-checked={soundEnabled}
                onClick={toggleSound}
                className="border-divider bg-surface-muted/75 focus-visible:outline-ring flex w-full items-center justify-between rounded-[16px] border px-3.5 py-2.5 text-[13px] font-medium focus-visible:outline-2"
              >
                <span className="flex items-center gap-2.5">
                  {soundEnabled ? (
                    <Volume2
                      className="text-os-accent size-4"
                      aria-hidden="true"
                    />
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
                    "relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors",
                    soundEnabled ? "bg-os-accent" : "bg-text-muted/30"
                  )}
                >
                  <span
                    className={cn(
                      "bg-os-accent-foreground shadow-window inline-block size-4.5 rounded-full transition-transform",
                      soundEnabled ? "translate-x-4.5" : "translate-x-1"
                    )}
                  />
                </span>
              </button>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
