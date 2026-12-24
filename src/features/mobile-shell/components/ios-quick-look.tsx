"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  domAnimation,
  domMax,
  LazyMotion,
  m,
  useReducedMotion,
} from "motion/react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Heart,
  Info,
  Share,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useMobileFavoritesStore } from "@/features/mobile-shell/store/use-mobile-favorites-store";
import { APPLE_SPRING } from "@/features/window-manager";
import { cn } from "@/lib/utils";

export interface IosPhotoViewerItem {
  id: string;
  title: string;
  imageUrl: string;
  caption?: string;
  tag?: string;
  projectSlug?: string;
  projectName?: string;
  year?: string;
}

export interface IosPhotoViewerPayload {
  items: readonly IosPhotoViewerItem[];
  initialIndex: number;
}

export interface IosPhotoViewerProps {
  payload: IosPhotoViewerPayload | null;
  onOpenCaseStudy?: (slug: string) => void;
  onClose: () => void;
}

/**
 * Full-screen native dark iOS Photos / Quick Look image viewer:
 * horizontal swipe & arrow browsing, bottom thumbnail filmstrip scrubber,
 * double-tap / button zoom (1x ↔ 2x), synced Favorites heart, Share/Download,
 * and slide-up Info drawer with direct Case Study jump.
 */
export function IosPhotoViewer({
  payload,
  onOpenCaseStudy,
  onClose,
}: IosPhotoViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const favoriteIds = useMobileFavoritesStore((s) => s.favoriteIds);
  const hydrateFavorites = useMobileFavoritesStore((s) => s.hydrate);
  const onToggleFavorite = useMobileFavoritesStore((s) => s.toggle);

  useEffect(() => {
    hydrateFavorites();
  }, [hydrateFavorites]);
  const [navState, setNavState] = useState<{
    source: IosPhotoViewerPayload | null;
    index: number;
  }>({ source: payload, index: payload?.initialIndex ?? 0 });
  const [zoomed, setZoomed] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const items = payload?.items ?? [];
  const rawIndex =
    navState.source === payload ? navState.index : (payload?.initialIndex ?? 0);
  const activeIndex =
    items.length > 0 ? Math.min(Math.max(0, rawIndex), items.length - 1) : 0;
  const activeItem = items[activeIndex] ?? null;

  const setIndex = (next: number) => {
    if (!payload || items.length === 0) return;
    const bounded = Math.min(Math.max(0, next), items.length - 1);
    setZoomed(false);
    setNavState({ source: payload, index: bounded });
  };

  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (infoOpen) setInfoOpen(false);
        else onClose();
      } else if (e.key === "ArrowLeft" && activeIndex > 0) {
        setZoomed(false);
        setNavState({ source: payload, index: activeIndex - 1 });
      } else if (e.key === "ArrowRight" && activeIndex < items.length - 1) {
        setZoomed(false);
        setNavState({ source: payload, index: activeIndex + 1 });
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [payload, infoOpen, activeIndex, items.length, onClose]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((cur) => (cur === msg ? null : cur));
    }, 1800);
  };

  const handleShare = async () => {
    if (!activeItem) return;
    const shareUrl = `${window.location.origin}${activeItem.imageUrl}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: activeItem.title,
          text: activeItem.caption ?? activeItem.title,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall through to copy if dismissed or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Image link copied");
    } catch {
      showToast("Ready to download");
    }
  };

  const isFavorite = activeItem ? favoriteIds.includes(activeItem.id) : false;

  return (
    <LazyMotion features={domMax} strict>
      <AnimatePresence>
        {payload && activeItem ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="quicktime-stage-fullscreen bg-foreground dark:bg-canvas text-os-accent-foreground fixed inset-0 z-[970] flex flex-col select-none"
          >
            {/* Symmetric Collision-Proof Dark iOS Photo Top Bar */}
            <div className="quicktime-top-scrim grid h-14 shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)_minmax(0,1fr)] items-center gap-2 px-2.5">
              <button
                type="button"
                onClick={onClose}
                className="text-os-accent-foreground focus-visible:outline-ring inline-flex max-w-full min-w-0 items-center justify-self-start rounded-lg px-1 py-1 text-[15px] font-medium focus-visible:outline-2 active:opacity-60"
              >
                <ChevronLeft
                  className="-ml-1 size-5 shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">Done</span>
              </button>

              <div className="min-w-0 text-center">
                <p className="truncate text-[14px] leading-tight font-semibold">
                  {activeItem.title}
                </p>
                {items.length > 1 ? (
                  <p className="mt-0.5 font-mono text-[10.5px] leading-none tabular-nums opacity-70">
                    {activeIndex + 1} of {items.length}
                  </p>
                ) : null}
              </div>

              <a
                href={activeItem.imageUrl}
                download
                aria-label="Download image"
                className="text-os-accent-foreground/85 hover:text-os-accent-foreground focus-visible:outline-ring flex size-9 items-center justify-center justify-self-end rounded-full focus-visible:outline-2 active:scale-95"
              >
                <Download className="size-4.5" aria-hidden="true" />
              </a>
            </div>

            {/* Center Swipeable & Zoomable Photo Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2">
              <m.div
                key={activeItem.id}
                drag={zoomed || items.length <= 1 ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.28}
                onDragEnd={(_e, info) => {
                  if (zoomed) return;
                  if (info.offset.x < -55 && activeIndex < items.length - 1) {
                    setIndex(activeIndex + 1);
                  } else if (info.offset.x > 55 && activeIndex > 0) {
                    setIndex(activeIndex - 1);
                  }
                }}
                onDoubleClick={() => setZoomed((z) => !z)}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97 }
                }
                animate={{ opacity: 1, scale: zoomed ? 1.85 : 1 }}
                transition={
                  prefersReducedMotion ? { duration: 0.14 } : APPLE_SPRING
                }
                className={cn(
                  "relative h-full w-full",
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                )}
              >
                <Image
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  fill
                  sizes="100vw"
                  priority
                  draggable={false}
                  className="pointer-events-none object-contain"
                />
              </m.div>

              {/* Edge Navigation Chevrons */}
              {items.length > 1 && activeIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setIndex(activeIndex - 1)}
                  aria-label="Previous photo"
                  className="quicktime-hud absolute left-3 flex size-9 items-center justify-center rounded-full active:scale-90"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
              ) : null}

              {items.length > 1 && activeIndex < items.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setIndex(activeIndex + 1)}
                  aria-label="Next photo"
                  className="quicktime-hud absolute right-3 flex size-9 items-center justify-center rounded-full active:scale-90"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              ) : null}

              {/* Subtle iOS Action Toast */}
              <AnimatePresence>
                {toast ? (
                  <m.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="quicktime-hud pointer-events-none absolute bottom-4 rounded-full px-4 py-1.5 text-[12px] font-medium"
                  >
                    {toast}
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Bottom Filmstrip Scrubber + Native iOS Photos Action Bar */}
            <div className="shrink-0 space-y-2.5 px-3 pt-2 pb-7">
              {items.length > 1 ? (
                <div className="flex [scrollbar-width:none] items-center justify-center gap-1.5 overflow-x-auto py-1 [&::-webkit-scrollbar]:hidden">
                  {items.map((item, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setIndex(idx)}
                        aria-label={`View ${item.title}`}
                        aria-current={isCurrent ? "true" : undefined}
                        className={cn(
                          "relative h-10 shrink-0 overflow-hidden rounded-[5px] transition-all",
                          isCurrent
                            ? "ring-os-accent-foreground w-12 opacity-100 ring-2"
                            : "w-7 opacity-45 hover:opacity-75"
                        )}
                      >
                        <Image
                          src={item.imageUrl}
                          alt=""
                          fill
                          loading="lazy"
                          sizes="48px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <div className="quicktime-hud mx-auto flex max-w-[360px] items-center justify-around rounded-full px-4 py-2">
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  aria-label="Share photo"
                  className="flex size-9 items-center justify-center rounded-full active:scale-90"
                >
                  <Share className="size-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(activeItem.id)}
                  aria-label={
                    isFavorite ? "Remove from Favorites" : "Add to Favorites"
                  }
                  aria-pressed={isFavorite}
                  className="flex size-9 items-center justify-center rounded-full active:scale-90"
                >
                  <Heart
                    className={cn(
                      "size-5 transition-colors",
                      isFavorite && "fill-os-danger text-os-danger"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  aria-pressed={zoomed}
                  className="flex size-9 items-center justify-center rounded-full active:scale-90"
                >
                  {zoomed ? (
                    <ZoomOut className="size-5" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="size-5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setInfoOpen((v) => !v)}
                  aria-label="Photo details"
                  aria-pressed={infoOpen}
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full active:scale-90",
                    infoOpen && "bg-os-accent text-os-accent-foreground"
                  )}
                >
                  <Info className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Slide-Up iOS Photo Info Sheet */}
            <AnimatePresence>
              {infoOpen ? (
                <m.div
                  initial={{ opacity: 0, y: 120 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 120 }}
                  transition={
                    prefersReducedMotion ? { duration: 0.14 } : APPLE_SPRING
                  }
                  className="macos-popover-vibrancy border-glass-border bg-surface/95 dark:bg-window/95 text-text-primary shadow-window-focused absolute inset-x-3 bottom-6 z-20 space-y-3 rounded-[24px] border p-4 backdrop-blur-3xl"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-text-muted font-mono text-[10.5px] tracking-wider uppercase">
                        {activeItem.projectName ?? "Portfolio Screen"}
                        {activeItem.year ? ` · ${activeItem.year}` : ""}
                      </p>
                      <h4 className="text-text-primary mt-0.5 text-[16px] font-semibold">
                        {activeItem.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setInfoOpen(false)}
                      aria-label="Close photo info"
                      className="bg-surface-muted text-text-secondary flex size-7 shrink-0 items-center justify-center rounded-full"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>

                  {activeItem.tag ? (
                    <span className="bg-os-accent-soft text-os-accent inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                      {activeItem.tag}
                    </span>
                  ) : null}

                  {activeItem.caption ? (
                    <p className="text-text-secondary text-[13.5px] leading-relaxed">
                      {activeItem.caption}
                    </p>
                  ) : null}

                  {activeItem.projectSlug && onOpenCaseStudy ? (
                    <button
                      type="button"
                      onClick={() => {
                        const slug = activeItem.projectSlug;
                        setInfoOpen(false);
                        onClose();
                        if (slug) onOpenCaseStudy(slug);
                      }}
                      className="bg-os-accent text-os-accent-foreground flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-semibold active:opacity-85"
                    >
                      <BookOpen className="size-4" aria-hidden="true" />
                      <span>Open Case Study in Safari</span>
                    </button>
                  ) : null}
                </m.div>
              ) : null}
            </AnimatePresence>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}

export interface IosTextViewerPayload {
  title: string;
  subtitle?: string;
  paragraphs: readonly string[];
}

export interface IosTextViewerProps {
  payload: IosTextViewerPayload | null;
  onClose: () => void;
}

type ReaderFont = "sans" | "serif" | "mono";

/**
 * Full-screen authentic iOS Quick Look / Notes Text Viewer for `.txt` files:
 * Sans/Serif/Mono typography selector, A-/A+ readable size stepper, 1-tap Copy,
 * and native Share sheet.
 */
export function IosTextViewer({ payload, onClose }: IosTextViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [font, setFont] = useState<ReaderFont>("sans");
  const [fontSize, setFontSize] = useState(16);
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [payload, onClose]);

  const fullText = payload ? payload.paragraphs.join("\n\n") : "";

  const handleCopy = async () => {
    if (!fullText) return;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    if (!payload) return;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: payload.title,
          text: fullText,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopy();
  };

  const wordCount = fullText.trim() ? fullText.trim().split(/\s+/).length : 0;

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {payload ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={payload.title}
            initial={prefersReducedMotion ? { opacity: 0 } : { y: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: "100%" }}
            transition={
              prefersReducedMotion ? { duration: 0.16 } : APPLE_SPRING
            }
            className="bg-window-solid text-text-primary fixed inset-0 z-[970] flex flex-col overflow-hidden"
          >
            {/* Symmetric Collision-Proof iOS Quick Look Nav Bar */}
            <div className="border-divider bg-window-solid/95 grid h-14 shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)_minmax(0,1fr)] items-center gap-2 border-b px-2.5 backdrop-blur-xl">
              <button
                type="button"
                onClick={onClose}
                className="text-os-accent focus-visible:outline-ring inline-flex max-w-full min-w-0 items-center justify-self-start rounded-lg px-1 py-1 text-[15px] font-medium focus-visible:outline-2 active:opacity-60"
              >
                <ChevronLeft
                  className="-ml-1 size-5 shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">Done</span>
              </button>

              <div className="min-w-0 text-center">
                <p className="text-text-primary truncate text-[14.5px] leading-tight font-semibold">
                  {payload.title}
                </p>
                <p className="text-text-muted mt-0.5 truncate text-[10.5px] leading-none tabular-nums">
                  {wordCount} words · Plain Text
                </p>
              </div>

              <button
                type="button"
                onClick={() => void handleCopy()}
                aria-label="Copy document text"
                className="text-os-accent focus-visible:outline-ring inline-flex items-center gap-1 justify-self-end rounded-lg px-1.5 py-1 text-[13.5px] font-medium focus-visible:outline-2 active:opacity-60"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Crisp Document Paper Body */}
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6">
              <article className="mx-auto max-w-[600px] space-y-4">
                {payload.subtitle ? (
                  <p className="text-text-muted font-mono text-[11px] tracking-wider uppercase">
                    {payload.subtitle}
                  </p>
                ) : null}

                <h3 className="text-text-primary text-[22px] leading-tight font-bold tracking-tight">
                  {payload.title.replace(/\.txt$/i, "")}
                </h3>

                <div
                  style={{ fontSize: `${fontSize}px`, lineHeight: 1.68 }}
                  className={cn(
                    "text-text-secondary space-y-4",
                    font === "serif" && "font-serif",
                    font === "mono" && "font-mono"
                  )}
                >
                  {payload.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </article>
            </div>

            {/* Working Bottom iOS Quick Look Reader Toolbar */}
            <div className="border-divider bg-window-solid/95 flex h-[78px] shrink-0 items-start justify-between border-t px-4 pt-2.5 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => void handleShare()}
                aria-label="Share document"
                className="text-os-accent flex size-9 items-center justify-center rounded-full active:opacity-60"
              >
                <Share className="size-5" aria-hidden="true" />
              </button>

              <div className="bg-surface-muted flex items-center gap-0.5 rounded-lg p-0.5">
                {(["sans", "serif", "mono"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFont(option)}
                    aria-pressed={font === option}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-[12px] font-medium capitalize transition-colors",
                      font === option
                        ? "bg-surface text-text-primary shadow-xs"
                        : "text-text-muted"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="bg-surface-muted flex items-center gap-1 rounded-lg px-1.5 py-1">
                <button
                  type="button"
                  onClick={() => setFontSize((s) => Math.max(13, s - 1))}
                  disabled={fontSize <= 13}
                  aria-label="Decrease text size"
                  className="text-text-primary px-1.5 text-[12px] font-semibold disabled:opacity-35"
                >
                  A−
                </button>
                <span className="bg-divider h-3.5 w-px" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setFontSize((s) => Math.min(21, s + 1))}
                  disabled={fontSize >= 21}
                  aria-label="Increase text size"
                  className="text-text-primary px-1.5 text-[14px] font-semibold disabled:opacity-35"
                >
                  A+
                </button>
              </div>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
