"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Expand, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ReelScene {
  id: string;
  image: string;
  title: string;
}

export interface ScrollTiltVideoStageProps {
  projectName: string;
  walkthroughSrc?: string | null;
  captionsUrl?: string | null;
  posterImage: string;
  reelScenes: readonly ReelScene[];
  enableScrollTilt: boolean;
  onOpenFullscreen: (index: number) => void;
}

const SCENE_DURATION_MS = 4200;

/**
 * 3D perspective scroll-scrubbed video stage for the Case Study hero:
 * - Tilted cleanly upward (`rotateX: 18deg`, `scale: 0.92`) at initial load (`scrollY = 0`)
 * - Smooth spring-damped flattening (`18deg -> 0deg`, `0.92 -> 1.0`) as the user scrolls down
 * - Video-first playback: renders a custom-chrome `<video>` when `walkthroughSrc` is set,
 *   or an auto-playing multi-scene kinetic product reel across real project screens until
 *   custom walkthrough recordings are uploaded.
 */
export function ScrollTiltVideoStage({
  projectName,
  walkthroughSrc,
  captionsUrl,
  posterImage,
  reelScenes,
  enableScrollTilt,
  onOpenFullscreen,
}: ScrollTiltVideoStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldTilt = enableScrollTilt && !prefersReducedMotion;

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });

  const rotateX = useTransform(smoothScroll, [0, 340], [18, 0], {
    clamp: true,
  });
  const scale = useTransform(smoothScroll, [0, 340], [0.92, 1], {
    clamp: true,
  });
  const translateY = useTransform(smoothScroll, [0, 340], [16, 0], {
    clamp: true,
  });
  const shadowOpacity = useTransform(smoothScroll, [0, 340], [0.42, 0.18], {
    clamp: true,
  });

  // Video controls state (when walkthroughSrc is provided)
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Kinetic multi-scene reel state (when walkthroughSrc is null)
  const scenes =
    reelScenes.length > 0
      ? reelScenes
      : [{ id: "poster", image: posterImage, title: projectName }];
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isReelPlaying, setIsReelPlaying] = useState(true);

  useEffect(() => {
    if (walkthroughSrc || !isReelPlaying || scenes.length <= 1) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % scenes.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [walkthroughSrc, isReelPlaying, scenes.length]);

  const toggleVideoPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsVideoPlaying(true);
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleVideoMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const activeScene = scenes[sceneIndex] ?? scenes[0];

  return (
    <div className="relative mt-8 [perspective:1600px] sm:mt-10">
      <motion.div
        style={
          shouldTilt
            ? {
                rotateX,
                scale,
                y: translateY,
                transformOrigin: "center bottom",
              }
            : undefined
        }
        className="relative will-change-transform"
      >
        <div className="showcase-print-mat rounded-2xl">
          <div className="bg-showcase-surface-muted group relative aspect-[16/9] w-full overflow-hidden rounded-[10px]">
            {walkthroughSrc ? (
              <>
                <video
                  ref={videoRef}
                  src={walkthroughSrc}
                  poster={posterImage}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  onClick={toggleVideoPlay}
                  className="h-full w-full cursor-pointer object-cover"
                >
                  {captionsUrl ? (
                    <track
                      kind="captions"
                      src={captionsUrl}
                      srcLang="en"
                      label="English"
                    />
                  ) : null}
                </video>

                {/* Minimal Video Controls */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 bg-gradient-to-t from-black/55 via-black/15 to-transparent px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={toggleVideoPlay}
                    aria-label={isVideoPlaying ? "Pause video" : "Play video"}
                    className="pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80"
                  >
                    {isVideoPlaying ? (
                      <Pause className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Play
                        className="size-3.5 translate-x-[0.5px]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleVideoMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80"
                  >
                    {isMuted ? (
                      <VolumeX className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Volume2 className="size-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenFullscreen(0)}
                    aria-label="Inspect fullscreen"
                    className="pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80"
                  >
                    <Expand className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={activeScene.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeScene.image}
                      alt={`${projectName} — ${activeScene.title}`}
                      fill
                      priority={sceneIndex === 0}
                      sizes="(max-width: 1024px) 94vw, 1024px"
                      className={cn(
                        "object-cover object-top",
                        isReelPlaying && !prefersReducedMotion
                          ? "animate-showcase-ken-burns"
                          : ""
                      )}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Click surface to open fullscreen inspector */}
                <button
                  type="button"
                  onClick={() => onOpenFullscreen(0)}
                  aria-label={`Inspect ${projectName} showcase fullscreen`}
                  className="absolute inset-0 z-10 cursor-pointer"
                />

                {/* Minimal Cinema Scrub Bar & Transport Controls */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 bg-gradient-to-t from-black/55 via-black/15 to-transparent px-4 pt-12 pb-3.5">
                  {/* Segmented Timeline Scrubber */}
                  <div className="pointer-events-auto flex max-w-xs flex-1 items-center gap-1.5">
                    {scenes.map((scene, idx) => {
                      const isActive = idx === sceneIndex;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSceneIndex(idx);
                          }}
                          aria-label={`Jump to scene ${idx + 1}: ${scene.title}`}
                          className="group/seg flex h-3 flex-1 cursor-pointer items-center"
                        >
                          <span
                            className={cn(
                              "block h-[2.5px] w-full rounded-full transition-all duration-300",
                              isActive
                                ? "bg-white"
                                : "bg-white/35 group-hover/seg:bg-white/65"
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Subtle Transport Controls */}
                  <div className="pointer-events-auto flex items-center gap-1.5">
                    {scenes.length > 1 ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsReelPlaying((prev) => !prev);
                        }}
                        aria-label={
                          isReelPlaying
                            ? "Pause preview reel"
                            : "Play preview reel"
                        }
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75"
                      >
                        {isReelPlaying ? (
                          <Pause className="size-3.5" aria-hidden="true" />
                        ) : (
                          <Play
                            className="size-3.5 translate-x-[0.5px]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    ) : null}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenFullscreen(0);
                      }}
                      aria-label="Inspect fullscreen"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75"
                    >
                      <Expand className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* Subtle Grounded 3D Contact Shadow Beneath Tilted Frame */}
      {shouldTilt ? (
        <motion.div
          aria-hidden="true"
          style={{ opacity: shadowOpacity }}
          className="pointer-events-none mx-auto -mt-3 h-7 w-[86%] rounded-full bg-black/40 blur-2xl"
        />
      ) : null}
    </div>
  );
}
