"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Captions, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { SHOWREEL_CONFIG } from "@/config/portfolio-data";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import { cn } from "@/lib/utils";
import type { ShowreelConfig } from "@/types";

const QUICKTIME_SPRING = {
  type: "spring",
  bounce: 0,
  duration: 0.36,
} as const;

function formatClockSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export interface QuickTimePlayerProps {
  open: boolean;
  onClose: () => void;
  layoutId?: string;
  config?: ShowreelConfig;
}

/**
 * Centered 16:9 frameless QuickTime X liquid-glass modal (`z-[980]`) with
 * `layoutId` shared-element continuity, scrubber bar, chapter jump pills,
 * captions toggle, and Ken-Burns interactive chapter stage fallback when no
 * external video source is configured yet.
 */
export function QuickTimePlayer({
  open,
  onClose,
  layoutId = "showreel-player",
  config = SHOWREEL_CONFIG,
}: QuickTimePlayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(40);

  const videoSrc = getOptimizedVideoUrl(config.fullVideoUrl);
  const posterUrl = getVideoPosterUrl(config.fullVideoUrl, config.posterImage);

  const scheduleControlsHide = useCallback(() => {
    setControlsVisible(true);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const togglePlay = useCallback(() => {
    scheduleControlsHide();
    if (videoSrc && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  }, [videoSrc, scheduleControlsHide]);

  // Preview progress ticker when playing without external video stream
  useEffect(() => {
    if (!open || videoSrc || !isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => (prev + 1 > duration ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [open, videoSrc, isPlaying, duration]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key === " ") {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "BUTTON" || tag === "INPUT" || tag === "A") return;
        e.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [open, onClose, togglePlay]);

  const seekTo = (seconds: number) => {
    scheduleControlsHide();
    setCurrentTime(seconds);
    if (videoSrc && videoRef.current) {
      videoRef.current.currentTime = seconds;
    }
  };

  const toggleMute = () => {
    scheduleControlsHide();
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  };

  const activeChapter = config.chapters.reduce((acc, ch) =>
    currentTime >= ch.timestampSeconds ? ch : acc
  );

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="bg-canvas/75 fixed inset-0 z-[980] flex items-center justify-center p-4 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={config.title}
          onClick={onClose}
        >
          <motion.div
            layoutId={prefersReducedMotion ? undefined : layoutId}
            transition={
              prefersReducedMotion ? { duration: 0.16 } : QUICKTIME_SPRING
            }
            onClick={(e) => e.stopPropagation()}
            onMouseMove={scheduleControlsHide}
            onTouchStart={scheduleControlsHide}
            className="rounded-widget border-glass-highlight bg-surface shadow-window-focused relative aspect-video w-full max-w-4xl overflow-hidden border"
          >
            {/* Video Stream or Ken-Burns Interactive Chapter Preview */}
            {videoSrc ? (
              <video
                ref={videoRef}
                src={videoSrc}
                poster={posterUrl}
                autoPlay
                muted={isMuted}
                playsInline
                onLoadedMetadata={(e) => {
                  const d = e.currentTarget.duration;
                  if (Number.isFinite(d) && d > 0) setDuration(d);
                }}
                onTimeUpdate={(e) =>
                  setCurrentTime(e.currentTarget.currentTime)
                }
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onClick={togglePlay}
                className="h-full w-full cursor-pointer object-cover"
              >
                {config.captionsUrl && captionsOn ? (
                  <track
                    kind="captions"
                    src={config.captionsUrl}
                    srcLang="en"
                    label="English"
                    default
                  />
                ) : null}
              </video>
            ) : (
              <div
                onClick={togglePlay}
                className="relative h-full w-full cursor-pointer overflow-hidden"
              >
                <motion.div
                  animate={
                    prefersReducedMotion || !isPlaying
                      ? undefined
                      : { scale: [1, 1.05, 1] }
                  }
                  transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={posterUrl}
                    alt={config.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                  />
                </motion.div>

                <div className="from-canvas/85 via-canvas/20 to-canvas/45 pointer-events-none absolute inset-0 bg-gradient-to-t" />

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <span className="border-glass-highlight bg-window/75 text-text-primary rounded-full border px-3 py-1 font-mono text-[11px] backdrop-blur-xl">
                    Chapter · {activeChapter.label}
                  </span>
                  <h3 className="text-text-primary mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                    {config.title}
                  </h3>
                  <p className="text-text-secondary mt-1 max-w-md text-xs sm:text-sm">
                    Interactive chapter preview active — full Showreel video
                    stream plugs in seamlessly in Sub-Phase 5.2.
                  </p>
                </div>
              </div>
            )}

            {/* Top Floating Glass Chrome */}
            <div
              className={cn(
                "absolute inset-x-4 top-4 flex items-center justify-between gap-3 transition-opacity duration-200",
                controlsVisible ? "opacity-100" : "opacity-0"
              )}
            >
              <span className="border-glass-highlight bg-window/80 text-text-primary shadow-window truncate rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-xl">
                {config.title} · {config.durationLabel}
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Showreel player"
                className="border-glass-highlight bg-window/85 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring shadow-window flex size-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-xl transition-colors focus-visible:outline-2"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Floating QuickTime X Glass Scrubber */}
            <div
              className={cn(
                "absolute inset-x-4 bottom-4 transition-all duration-200",
                controlsVisible
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-2 opacity-0"
              )}
            >
              <div className="border-glass-highlight bg-window/85 shadow-window space-y-2.5 rounded-2xl border px-4 py-2.5 backdrop-blur-2xl">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
                    className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring flex size-7 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-90 focus-visible:outline-2"
                  >
                    {isPlaying ? (
                      <Pause className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="ml-0.5 size-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={0.5}
                    value={Math.min(currentTime, duration)}
                    onChange={(e) => seekTo(Number(e.target.value))}
                    aria-label="Seek showreel timeline"
                    className="accent-os-accent h-1.5 flex-1 cursor-pointer"
                  />

                  <span className="text-text-secondary shrink-0 font-mono text-[11px] tabular-nums">
                    {formatClockSeconds(currentTime)} /{" "}
                    {formatClockSeconds(duration)}
                  </span>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
                    className="text-text-secondary hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2"
                  >
                    {isMuted ? (
                      <VolumeX className="size-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="size-4" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      scheduleControlsHide();
                      setCaptionsOn((c) => !c);
                    }}
                    aria-label="Toggle captions"
                    aria-pressed={captionsOn}
                    className={cn(
                      "focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2",
                      captionsOn
                        ? "text-os-accent"
                        : "text-text-muted hover:text-text-primary"
                    )}
                  >
                    <Captions className="size-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Chapter Jump Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {config.chapters.map((chapter) => {
                    const isCurrent = activeChapter.label === chapter.label;
                    return (
                      <button
                        key={chapter.label}
                        type="button"
                        onClick={() => seekTo(chapter.timestampSeconds)}
                        className={cn(
                          "focus-visible:outline-ring rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-2",
                          isCurrent
                            ? "bg-os-accent text-os-accent-foreground"
                            : "bg-surface-muted/80 text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                        )}
                      >
                        {chapter.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
