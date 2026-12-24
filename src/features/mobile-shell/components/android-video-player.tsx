"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  Captions,
  Lock,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  RotateCw,
  Share2,
  Unlock,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SHOWREEL_CONFIG } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "@/lib/media/cloudinary";
import { cn } from "@/lib/utils";
import type { ShowreelConfig } from "@/types";

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2] as const;

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export interface AndroidVideoPlayerProps {
  open: boolean;
  onClose: () => void;
  config?: ShowreelConfig;
}

/**
 * Full-screen native Android / Material mobile video player replica (`z-[985]`):
 * - Pitch-black cinema viewport covering 100% of mobile screen
 * - Top gradient header: Back arrow, Showreel title + active chapter subtitle,
 *   playback speed stepper (0.75x–2x), Mute/Sound, and Screen Lock
 * - Center transport overlay: Rewind 10s, prominent Material circular Play/Pause,
 *   Forward 10s + double-tap left/right screen zones with skip ripple feedback
 * - Bottom scrubber bar: Chapter jump chips, touch-friendly seek bar with
 *   chapter ticks, Captions, Repeat/Loop, Share, and Fit/Fill aspect toggle
 */
export function AndroidVideoPlayer({
  open,
  onClose,
  config = SHOWREEL_CONFIG,
}: AndroidVideoPlayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<number | null>(null);
  const skipTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lastTapRef = useRef<{ time: number; side: "left" | "right" | null }>({
    time: 0,
    side: null,
  });

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [fillMode, setFillMode] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [rateIndex, setRateIndex] = useState(1); // 1.0x
  const [controlsVisible, setControlsVisible] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(40);
  const [skipFeedback, setSkipFeedback] = useState<"back" | "forward" | null>(
    null
  );
  const [toast, setToast] = useState<string | null>(null);

  const videoSrc = getOptimizedVideoUrl(config.fullVideoUrl);
  const posterUrl = getVideoPosterUrl(config.fullVideoUrl, config.posterImage);
  const playbackRate = PLAYBACK_RATES[rateIndex] ?? 1;

  const scheduleHide = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, 3200);
  }, []);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  useEffect(() => {
    if (!open) return;
    scheduleHide();
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [open, scheduleHide]);

  // Smooth playback clock when showing poster preview before final MP4 upload
  useEffect(() => {
    if (!open || videoSrc || !isPlaying) return;
    const stepMs = Math.max(120, Math.round(1000 / playbackRate));
    const id = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 1 >= duration) {
          if (isLooping) return 0;
          setIsPlaying(false);
          return duration;
        }
        return prev + 1;
      });
    }, stepMs);
    return () => window.clearInterval(id);
  }, [open, videoSrc, isPlaying, duration, isLooping, playbackRate]);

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

  // Clear transient UI timers on unmount
  useEffect(() => {
    return () => {
      if (skipTimerRef.current !== null) {
        window.clearTimeout(skipTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Escape exits player cleanly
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

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 1700);
  };

  const togglePlay = () => {
    revealControls();
    if (videoSrc && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
      return;
    }
    setIsPlaying((prev) => {
      if (!prev && currentTime >= duration) setCurrentTime(0);
      return !prev;
    });
  };

  const seekTo = (seconds: number) => {
    revealControls();
    const clamped = Math.min(duration, Math.max(0, seconds));
    setCurrentTime(clamped);
    if (videoSrc && videoRef.current) {
      videoRef.current.currentTime = clamped;
    }
  };

  const triggerSkip = (delta: number) => {
    seekTo(currentTime + delta);
    setSkipFeedback(delta < 0 ? "back" : "forward");
    if (skipTimerRef.current !== null) {
      window.clearTimeout(skipTimerRef.current);
    }
    skipTimerRef.current = window.setTimeout(() => setSkipFeedback(null), 550);
  };

  const cycleRate = () => {
    revealControls();
    const nextIdx = (rateIndex + 1) % PLAYBACK_RATES.length;
    const nextRate = PLAYBACK_RATES[nextIdx] ?? 1;
    setRateIndex(nextIdx);
    if (videoRef.current) {
      videoRef.current.playbackRate = nextRate;
    }
    showToast(`Playback speed ${nextRate}×`);
  };

  const toggleMute = () => {
    revealControls();
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) videoRef.current.muted = next;
      return next;
    });
  };

  const handleShare = async () => {
    revealControls();
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: config.title,
          url: SITE_CONFIG.url,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.url);
      showToast("Showreel link copied");
    } catch {
      showToast("Showreel ready");
    }
  };

  const handleStageTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isLocked) {
      revealControls();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
    const side: "left" | "right" | null =
      relX < 0.35 ? "left" : relX > 0.65 ? "right" : null;
    const now = Date.now();

    if (
      side &&
      lastTapRef.current.side === side &&
      now - lastTapRef.current.time < 300
    ) {
      lastTapRef.current = { time: 0, side: null };
      triggerSkip(side === "left" ? -10 : 10);
      return;
    }

    lastTapRef.current = { time: now, side };
    setControlsVisible((v) => {
      const next = !v;
      if (next) scheduleHide();
      return next;
    });
  };

  // Determine current chapter label from elapsed timestamp
  const activeChapter =
    [...config.chapters]
      .reverse()
      .find((ch) => currentTime >= ch.timestampSeconds) ?? config.chapters[0];

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {open ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={config.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="quicktime-stage-fullscreen bg-foreground dark:bg-canvas text-os-accent-foreground fixed inset-0 z-[985] flex flex-col overflow-hidden select-none"
          >
            {/* Full-Bleed Cinema Viewport + Double-Tap Skip Zones */}
            <div
              onClick={handleStageTap}
              className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden"
            >
              {videoSrc ? (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={posterUrl}
                  width={1280}
                  height={720}
                  preload="metadata"
                  autoPlay={!prefersReducedMotion}
                  loop={isLooping}
                  muted={isMuted}
                  playsInline
                  onLoadedMetadata={(e) => {
                    const d = e.currentTarget.duration;
                    if (Number.isFinite(d) && d > 0) setDuration(d);
                    e.currentTarget.playbackRate = playbackRate;
                  }}
                  onTimeUpdate={(e) =>
                    setCurrentTime(e.currentTarget.currentTime)
                  }
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className={cn(
                    "h-full w-full transition-all duration-300",
                    fillMode ? "object-cover" : "object-contain"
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
                <div className="relative h-full w-full overflow-hidden">
                  <m.div
                    animate={
                      prefersReducedMotion || !isPlaying
                        ? undefined
                        : { scale: [1, 1.045, 1] }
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
                      priority
                      sizes="100vw"
                      className={cn(
                        "transition-all duration-300",
                        fillMode ? "object-cover" : "object-contain"
                      )}
                    />
                  </m.div>
                </div>
              )}

              {/* Android Double-Tap +/-10s Ripple Indicator */}
              <AnimatePresence>
                {skipFeedback ? (
                  <m.div
                    key={skipFeedback}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.18 }}
                    className={cn(
                      "quicktime-hud pointer-events-none absolute top-1/2 flex -translate-y-1/2 flex-col items-center gap-1 rounded-full px-5 py-3.5",
                      skipFeedback === "back" ? "left-8" : "right-8"
                    )}
                  >
                    {skipFeedback === "back" ? (
                      <RotateCcw className="size-6" aria-hidden="true" />
                    ) : (
                      <RotateCw className="size-6" aria-hidden="true" />
                    )}
                    <span className="font-mono text-[11px] font-semibold">
                      {skipFeedback === "back" ? "-10s" : "+10s"}
                    </span>
                  </m.div>
                ) : null}
              </AnimatePresence>

              {/* Locked Screen Unlock Pill */}
              {isLocked && controlsVisible ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsLocked(false);
                    revealControls();
                  }}
                  className="quicktime-hud absolute top-12 left-4 z-30 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold active:scale-95"
                >
                  <Unlock className="size-4" aria-hidden="true" />
                  <span>Unlock Screen</span>
                </button>
              ) : null}

              {/* Center Android Material Transport Overlay */}
              <AnimatePresence>
                {!isLocked && controlsVisible ? (
                  <m.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    onClick={(e) => e.stopPropagation()}
                    className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-9"
                  >
                    <button
                      type="button"
                      onClick={() => triggerSkip(-10)}
                      aria-label="Rewind 10 seconds"
                      className="quicktime-hud pointer-events-auto flex size-12 flex-col items-center justify-center rounded-full active:scale-90"
                    >
                      <RotateCcw className="size-5" aria-hidden="true" />
                      <span className="-mt-0.5 font-mono text-[9px] font-bold">
                        10
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="quicktime-hud pointer-events-auto flex size-16 items-center justify-center rounded-full active:scale-92"
                    >
                      {isPlaying ? (
                        <Pause
                          className="size-7 fill-current"
                          aria-hidden="true"
                        />
                      ) : (
                        <Play
                          className="ml-1 size-7 fill-current"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => triggerSkip(10)}
                      aria-label="Forward 10 seconds"
                      className="quicktime-hud pointer-events-auto flex size-12 flex-col items-center justify-center rounded-full active:scale-90"
                    >
                      <RotateCw className="size-5" aria-hidden="true" />
                      <span className="-mt-0.5 font-mono text-[9px] font-bold">
                        10
                      </span>
                    </button>
                  </m.div>
                ) : null}
              </AnimatePresence>

              {/* Subtle Android Toast */}
              <AnimatePresence>
                {toast ? (
                  <m.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="quicktime-hud pointer-events-none absolute top-24 z-30 rounded-full px-4 py-1.5 text-[12px] font-medium"
                  >
                    {toast}
                  </m.div>
                ) : null}
              </AnimatePresence>

              {/* Top Android Player Header Gradient */}
              <AnimatePresence>
                {!isLocked && controlsVisible ? (
                  <m.header
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.16 }}
                    onClick={(e) => e.stopPropagation()}
                    className="quicktime-top-scrim absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 px-3 pt-4 pb-4"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close video player"
                        className="flex size-10 shrink-0 items-center justify-center rounded-full active:scale-90"
                      >
                        <ArrowLeft className="size-5.5" aria-hidden="true" />
                      </button>
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-semibold">
                          Showreel.mov
                        </p>
                        <p className="truncate text-[11.5px] opacity-75">
                          {activeChapter?.label ?? "Flagship Engineering"}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={cycleRate}
                        aria-label={`Playback speed ${playbackRate}x`}
                        className="quicktime-hud rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold active:scale-95"
                      >
                        {playbackRate}×
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? "Unmute" : "Mute"}
                        className="flex size-9 items-center justify-center rounded-full active:scale-90"
                      >
                        {isMuted ? (
                          <VolumeX className="size-5" aria-hidden="true" />
                        ) : (
                          <Volume2 className="size-5" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsLocked(true);
                          revealControls();
                        }}
                        aria-label="Lock touch controls"
                        className="flex size-9 items-center justify-center rounded-full active:scale-90"
                      >
                        <Lock className="size-4.5" aria-hidden="true" />
                      </button>
                    </div>
                  </m.header>
                ) : null}
              </AnimatePresence>

              {/* Bottom Android Scrubber, Chapters & Utility Controls */}
              <AnimatePresence>
                {!isLocked && controlsVisible ? (
                  <m.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 14 }}
                    transition={{ duration: 0.16 }}
                    onClick={(e) => e.stopPropagation()}
                    className="macos-widget-scrim absolute inset-x-0 bottom-0 z-20 space-y-3 px-4 pt-10 pb-8"
                  >
                    {/* Chapter Quick-Jump Chips */}
                    <div className="flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden">
                      {config.chapters.map((chapter) => {
                        const isCurrent =
                          activeChapter?.label === chapter.label;
                        return (
                          <button
                            key={chapter.label}
                            type="button"
                            onClick={() => seekTo(chapter.timestampSeconds)}
                            className={cn(
                              "shrink-0 rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors active:scale-95",
                              isCurrent
                                ? "bg-os-accent text-os-accent-foreground"
                                : "quicktime-hud opacity-85"
                            )}
                          >
                            {chapter.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Material Touch-Friendly Scrubber */}
                    <div className="space-y-1.5">
                      <div className="relative flex h-5 items-center">
                        <div
                          aria-hidden="true"
                          style={{ width: `${progressPercent}%` }}
                          className="bg-os-accent pointer-events-none absolute left-0 h-[4px] rounded-full"
                        />
                        {config.chapters.map((chapter) => {
                          if (chapter.timestampSeconds <= 0 || duration <= 0) {
                            return null;
                          }
                          const pct =
                            (chapter.timestampSeconds / duration) * 100;
                          return (
                            <span
                              key={chapter.label}
                              aria-hidden="true"
                              style={{ left: `${pct}%` }}
                              className="bg-os-accent-foreground/45 pointer-events-none absolute h-2 w-px"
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
                          aria-label="Seek video position"
                          className="quicktime-range relative z-10 w-full cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between font-mono text-[11px] tabular-nums opacity-85">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                    </div>

                    {/* Bottom Android Action Strip */}
                    <div className="flex items-center justify-between pt-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          revealControls();
                          setCaptionsOn((c) => !c);
                          showToast(
                            captionsOn ? "Captions off" : "Captions enabled"
                          );
                        }}
                        aria-label="Toggle captions"
                        aria-pressed={captionsOn}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-opacity",
                          captionsOn
                            ? "bg-os-accent/25 opacity-100"
                            : "opacity-75"
                        )}
                      >
                        <Captions className="size-4.5" aria-hidden="true" />
                        <span>CC</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          revealControls();
                          setIsLooping((l) => !l);
                          showToast(isLooping ? "Repeat off" : "Repeat on");
                        }}
                        aria-label="Toggle repeat"
                        aria-pressed={isLooping}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-opacity",
                          isLooping
                            ? "text-os-accent opacity-100"
                            : "opacity-75"
                        )}
                      >
                        <Repeat className="size-4.5" aria-hidden="true" />
                        <span>Loop</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleShare()}
                        aria-label="Share showreel"
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-medium opacity-80 active:opacity-100"
                      >
                        <Share2 className="size-4.5" aria-hidden="true" />
                        <span>Share</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          revealControls();
                          setFillMode((f) => !f);
                          showToast(
                            fillMode ? "Fit to screen" : "Zoom to fill"
                          );
                        }}
                        aria-label={fillMode ? "Fit video" : "Fill screen"}
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-medium opacity-80 active:opacity-100"
                      >
                        {fillMode ? (
                          <Minimize2 className="size-4.5" aria-hidden="true" />
                        ) : (
                          <Maximize2 className="size-4.5" aria-hidden="true" />
                        )}
                        <span>{fillMode ? "Fit" : "Zoom"}</span>
                      </button>
                    </div>
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
