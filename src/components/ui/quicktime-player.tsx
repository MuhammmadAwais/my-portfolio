"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  domMax,
  LazyMotion,
  m,
  useReducedMotion,
} from "motion/react";
import {
  Captions,
  FastForward,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Rewind,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SHOWREEL_CONFIG } from "@/config/portfolio-data";
import { useWindowStore } from "@/features/window-manager";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import { cn } from "@/lib/utils";
import type { ShowreelConfig } from "@/types";

const QUICKTIME_SPRING = {
  type: "spring",
  bounce: 0,
  duration: 0.34,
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
 * Exact macOS Sequoia QuickTime X Player replica (`z-[980]`):
 * - Windowed fullscreen inside the viewport below the 36px Menu Bar (never
 *   triggers OS/browser fullscreen) and remembers the user's last choice
 * - Auto-hiding top-left native macOS traffic lights (diagonal ⤢/⤡ green dot)
 *   + centered filename (`Showreel.mov`)
 * - Compact centered floating dark-glass QuickTime HUD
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

  const isFullscreen = useWindowStore((s) => s.quicktimeFullscreen);
  const setQuicktimeFullscreen = useWindowStore(
    (s) => s.setQuicktimeFullscreen
  );
  const toggleQuicktimeFullscreen = useWindowStore(
    (s) => s.toggleQuicktimeFullscreen
  );

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [captionsOn, setCaptionsOn] = useState(false);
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
    }, 2400);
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

  const seekTo = useCallback(
    (seconds: number) => {
      scheduleControlsHide();
      const clamped = Math.min(duration, Math.max(0, seconds));
      setCurrentTime(clamped);
      if (videoSrc && videoRef.current) {
        videoRef.current.currentTime = clamped;
      }
    },
    [duration, videoSrc, scheduleControlsHide]
  );

  const toggleMute = useCallback(() => {
    scheduleControlsHide();
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  }, [scheduleControlsHide]);

  const handleVolumeChange = (nextVol: number) => {
    scheduleControlsHide();
    const clamped = Math.min(1, Math.max(0, nextVol));
    setVolume(clamped);
    setIsMuted(clamped === 0);
    if (videoRef.current) {
      videoRef.current.volume = clamped;
      videoRef.current.muted = clamped === 0;
    }
  };

  const toggleWindowedFullscreen = useCallback(() => {
    scheduleControlsHide();
    toggleQuicktimeFullscreen();
  }, [scheduleControlsHide, toggleQuicktimeFullscreen]);

  // Release media buffers and decoder resources immediately when closed or unmounted
  useEffect(() => {
    const video = videoRef.current;
    if (!open && video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    return () => {
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    };
  }, [open]);

  // Smooth progress ticker when playing poster preview before final MP4 upload
  useEffect(() => {
    if (!open || videoSrc || !isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => (prev + 1 > duration ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [open, videoSrc, isPlaying, duration]);

  // Native QuickTime keyboard controls (Escape exits windowed fullscreen first)
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (isFullscreen) {
          setQuicktimeFullscreen(false);
        } else {
          onClose();
        }
        return;
      }

      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" && e.key !== "Escape") return;

      if (e.key === " ") {
        if (tag === "BUTTON" || tag === "A") return;
        e.preventDefault();
        togglePlay();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        seekTo(currentTime - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        seekTo(currentTime + 5);
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleMute();
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggleWindowedFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [
    open,
    isFullscreen,
    setQuicktimeFullscreen,
    onClose,
    togglePlay,
    seekTo,
    currentTime,
    toggleMute,
    toggleWindowedFullscreen,
  ]);

  const remainingSeconds = Math.max(0, duration - currentTime);
  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <LazyMotion features={domMax} strict>
      <AnimatePresence>
        {open ? (
          <div
            className={cn(
              "fixed inset-0 z-[980] flex items-center justify-center bg-transparent",
              isFullscreen ? "top-9 p-0" : "p-4 sm:p-8"
            )}
            role="dialog"
            aria-modal="true"
            aria-label={config.title}
            onClick={isFullscreen ? undefined : onClose}
          >
            <m.div
              layout
              layoutId={
                prefersReducedMotion || isFullscreen ? undefined : layoutId
              }
              transition={
                prefersReducedMotion ? { duration: 0.16 } : QUICKTIME_SPRING
              }
              onClick={(e) => e.stopPropagation()}
              onMouseMove={scheduleControlsHide}
              onTouchStart={scheduleControlsHide}
              className={cn(
                "bg-foreground dark:bg-canvas relative overflow-hidden select-none",
                isFullscreen
                  ? "quicktime-stage-fullscreen h-full w-full rounded-none"
                  : "rounded-window quicktime-stage border-glass-highlight shadow-window-focused aspect-video w-full max-w-4xl border"
              )}
            >
              {/* Clean Full-Bleed Cinema Frame (Zero Placeholder Overlay Copy) */}
              {videoSrc ? (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={posterUrl}
                  width={1280}
                  height={720}
                  preload="metadata"
                  autoPlay={!prefersReducedMotion}
                  muted={isMuted}
                  playsInline
                  onLoadedMetadata={(e) => {
                    const d = e.currentTarget.duration;
                    if (Number.isFinite(d) && d > 0) setDuration(d);
                    e.currentTarget.volume = volume;
                  }}
                  onTimeUpdate={(e) =>
                    setCurrentTime(e.currentTarget.currentTime)
                  }
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  onDoubleClick={toggleWindowedFullscreen}
                  className={cn(
                    "h-full w-full cursor-pointer",
                    isFullscreen ? "object-contain" : "object-cover"
                  )}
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
                  onDoubleClick={toggleWindowedFullscreen}
                  className="relative h-full w-full cursor-pointer overflow-hidden"
                >
                  <m.div
                    animate={
                      prefersReducedMotion || !isPlaying
                        ? undefined
                        : { scale: [1, 1.04, 1] }
                    }
                    transition={{
                      duration: 16,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={posterUrl}
                      alt={config.title}
                      fill
                      sizes={
                        isFullscreen
                          ? "100vw"
                          : "(max-width: 1024px) 100vw, 896px"
                      }
                      className={
                        isFullscreen ? "object-contain" : "object-cover"
                      }
                    />
                  </m.div>
                </div>
              )}

              {/* Authentic QuickTime X Auto-Hiding Top Chrome (Traffic Lights + Filename) */}
              <div
                className={cn(
                  "quicktime-top-scrim absolute inset-x-0 top-0 flex h-12 items-center justify-between px-4 transition-opacity duration-200",
                  controlsVisible
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                )}
              >
                <div
                  className="group/lights flex items-center gap-2"
                  role="group"
                  aria-label="QuickTime window controls"
                >
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close QuickTime Player"
                    className="bg-traffic-close quicktime-traffic-glyph text-foreground/75 dark:text-canvas/85 focus-visible:outline-ring flex size-3 items-center justify-center rounded-full transition-transform focus-visible:outline-2 active:scale-95"
                  >
                    <svg
                      viewBox="0 0 8 8"
                      className="size-2 opacity-0 transition-opacity group-hover/lights:opacity-100"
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
                    onClick={onClose}
                    aria-label="Minimize QuickTime Player"
                    className="bg-traffic-minimize quicktime-traffic-glyph text-foreground/75 dark:text-canvas/85 focus-visible:outline-ring flex size-3 items-center justify-center rounded-full transition-transform focus-visible:outline-2 active:scale-95"
                  >
                    <svg
                      viewBox="0 0 8 8"
                      className="size-2 opacity-0 transition-opacity group-hover/lights:opacity-100"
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
                    onClick={toggleWindowedFullscreen}
                    aria-label={
                      isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"
                    }
                    title={
                      isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"
                    }
                    className="bg-traffic-maximize quicktime-traffic-glyph text-foreground/75 dark:text-canvas/85 focus-visible:outline-ring flex size-3 items-center justify-center rounded-full transition-transform focus-visible:outline-2 active:scale-95"
                  >
                    {isFullscreen ? (
                      <svg
                        viewBox="0 0 8 8"
                        className="size-2 opacity-0 transition-opacity group-hover/lights:opacity-100"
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
                      <svg
                        viewBox="0 0 8 8"
                        className="size-2 opacity-0 transition-opacity group-hover/lights:opacity-100"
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

                <span className="macos-desktop-label truncate px-3 text-[12.5px] font-medium tracking-[-0.01em]">
                  Showreel.mov
                </span>

                <span className="w-13 shrink-0" aria-hidden="true" />
              </div>

              {/* Authentic Centered Floating QuickTime X Dark-Glass HUD Capsule */}
              <div
                className={cn(
                  "pointer-events-none absolute inset-x-4 bottom-5 flex justify-center transition-all duration-200",
                  controlsVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0"
                )}
              >
                <div className="quicktime-hud pointer-events-auto w-full max-w-[490px] space-y-2 rounded-[14px] px-4 py-2.5">
                  {/* Row 1: Volume (Left) · « Play/Pause » (Center) · CC / Windowed Fullscreen (Right) */}
                  <div className="grid grid-cols-3 items-center gap-2">
                    {/* Volume Cluster */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? "Unmute" : "Mute"}
                        className="rounded p-1 opacity-80 transition-opacity hover:opacity-100"
                      >
                        {isMuted || volume === 0 ? (
                          <VolumeX className="size-4" aria-hidden="true" />
                        ) : volume < 0.5 ? (
                          <Volume1 className="size-4" aria-hidden="true" />
                        ) : (
                          <Volume2 className="size-4" aria-hidden="true" />
                        )}
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={isMuted ? 0 : volume}
                        onChange={(e) =>
                          handleVolumeChange(Number(e.target.value))
                        }
                        aria-label="Volume"
                        className="quicktime-range hidden w-16 cursor-pointer sm:block"
                      />
                    </div>

                    {/* Monochrome Transport Controls */}
                    <div className="flex items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => seekTo(currentTime - 5)}
                        aria-label="Rewind 5 seconds"
                        className="rounded p-1 opacity-80 transition-all hover:opacity-100 active:scale-90"
                      >
                        <Rewind
                          className="size-4 fill-current"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause" : "Play"}
                        className="rounded-full p-1 opacity-95 transition-transform hover:scale-108 active:scale-92"
                      >
                        {isPlaying ? (
                          <Pause
                            className="size-5 fill-current"
                            aria-hidden="true"
                          />
                        ) : (
                          <Play
                            className="ml-0.5 size-5 fill-current"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => seekTo(currentTime + 5)}
                        aria-label="Forward 5 seconds"
                        className="rounded p-1 opacity-80 transition-all hover:opacity-100 active:scale-90"
                      >
                        <FastForward
                          className="size-4 fill-current"
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Secondary Media Actions */}
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          scheduleControlsHide();
                          setCaptionsOn((c) => !c);
                        }}
                        aria-label="Toggle captions"
                        aria-pressed={captionsOn}
                        className={cn(
                          "rounded p-1 transition-opacity",
                          captionsOn
                            ? "opacity-100"
                            : "opacity-55 hover:opacity-90"
                        )}
                      >
                        <Captions className="size-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={toggleWindowedFullscreen}
                        aria-label={
                          isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"
                        }
                        className="rounded p-1 opacity-75 transition-opacity hover:opacity-100"
                      >
                        {isFullscreen ? (
                          <Minimize2 className="size-3.5" aria-hidden="true" />
                        ) : (
                          <Maximize2 className="size-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Row 2: Elapsed · Ultra-Thin Scrubber with Chapter Ticks · -Remaining */}
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 shrink-0 font-mono text-[10.5px] tabular-nums opacity-75">
                      {formatClockSeconds(currentTime)}
                    </span>

                    <div className="relative flex flex-1 items-center">
                      <div
                        aria-hidden="true"
                        style={{ width: `${progressPercent}%` }}
                        className="pointer-events-none absolute left-0 h-[4px] rounded-full bg-white/85"
                      />
                      {config.chapters.map((chapter) => {
                        if (chapter.timestampSeconds <= 0 || duration <= 0) {
                          return null;
                        }
                        const pct = (chapter.timestampSeconds / duration) * 100;
                        return (
                          <span
                            key={chapter.label}
                            aria-hidden="true"
                            style={{ left: `${pct}%` }}
                            className="pointer-events-none absolute h-2 w-px bg-white/35"
                          />
                        );
                      })}
                      <input
                        type="range"
                        min={0}
                        max={duration}
                        step={0.25}
                        value={Math.min(currentTime, duration)}
                        onChange={(e) => seekTo(Number(e.target.value))}
                        aria-label="Seek timeline"
                        className="quicktime-range relative z-10 w-full cursor-pointer"
                      />
                    </div>

                    <span className="w-9 shrink-0 text-right font-mono text-[10.5px] tabular-nums opacity-75">
                      -{formatClockSeconds(remainingSeconds)}
                    </span>
                  </div>
                </div>
              </div>
            </m.div>
          </div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
