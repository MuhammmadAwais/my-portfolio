"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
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
 * 3D perspective scroll-scrubbed sticky video stage for the Case Study hero:
 * - Uses `transformOrigin: "center top"` so the tilted plate sits tight beneath
 *   the headline with zero artificial top gap.
 * - Gentle sticky runway (`md:pb-[360px]`) holds the video centered below the
 *   navbar while `rotateX` smoothly glides from `17deg -> 0deg` (`scrollY 0..420px`)
 *   and pauses cleanly flat for a calm visual beat before scrolling into the story.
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
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktopViewport(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const shouldTilt =
    enableScrollTilt && !prefersReducedMotion && isDesktopViewport;

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, {
    stiffness: 105,
    damping: 28,
    mass: 0.42,
  });

  const rotateX = useTransform(smoothScroll, [0, 360], [16, 0], {
    clamp: true,
  });
  const scale = useTransform(smoothScroll, [0, 360], [0.94, 1], {
    clamp: true,
  });
  const shadowOpacity = useTransform(smoothScroll, [0, 360], [0.4, 0.16], {
    clamp: true,
  });

  // Video controls state (when walkthroughSrc is provided)
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(true);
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
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    };
  }, []);

  useEffect(() => {
    if (walkthroughSrc || !isReelPlaying || !inView || scenes.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setSceneIndex((prev) => (prev + 1) % scenes.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [walkthroughSrc, isReelPlaying, inView, scenes.length]);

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
    <LazyMotion features={domAnimation} strict>
      <div ref={stageRef} className="relative mt-6 sm:mt-8">
        <div
          className={cn(
            "mx-auto [perspective:1600px]",
            shouldTilt &&
              "md:sticky md:top-24 md:max-w-[min(100%,calc((100dvh-140px)*16/9))]"
          )}
        >
          <m.div
            style={
              shouldTilt
                ? {
                    rotateX,
                    scale,
                    transformOrigin: "center top",
                  }
                : undefined
            }
            className="relative will-change-transform"
          >
            <div className="inspector-plate bg-showcase-surface-muted group relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              {walkthroughSrc ? (
                <>
                  <video
                    ref={videoRef}
                    src={walkthroughSrc}
                    poster={posterImage}
                    width={1280}
                    height={720}
                    preload="metadata"
                    autoPlay={!prefersReducedMotion}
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
                    <m.div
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
                        fetchPriority={sceneIndex === 0 ? "high" : undefined}
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 92vw, 1024px"
                        className={cn(
                          "object-cover object-top",
                          isReelPlaying && !prefersReducedMotion
                            ? "animate-showcase-ken-burns"
                            : ""
                        )}
                      />
                    </m.div>
                  </AnimatePresence>

                  {/* Click surface to open fullscreen inspector */}
                  <button
                    type="button"
                    onClick={() => onOpenFullscreen(0)}
                    aria-label={`Inspect ${projectName} showcase fullscreen`}
                    className="absolute inset-0 z-10 cursor-pointer"
                  />

                  {/* Minimal Cinema Scrub Bar & Transport Controls */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 bg-gradient-to-t from-black/55 via-black/15 to-transparent px-4 pt-10 pb-1.5">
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
                            className="group/seg flex min-h-7 flex-1 cursor-pointer items-center"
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
          </m.div>

          {/* Subtle Grounded 3D Contact Shadow Beneath Tilted Plate */}
          {shouldTilt ? (
            <m.div
              aria-hidden="true"
              style={{ opacity: shadowOpacity }}
              className="pointer-events-none mx-auto -mt-3 h-7 w-[86%] rounded-full bg-black/40 blur-2xl"
            />
          ) : null}
        </div>

        {/* Real Content-Box Runway Spacer so `md:sticky` travels smoothly & pauses flat */}
        {shouldTilt ? (
          <div aria-hidden="true" className="hidden md:block md:h-[280px]" />
        ) : null}
      </div>
    </LazyMotion>
  );
}
