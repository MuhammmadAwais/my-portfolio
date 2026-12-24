"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Box,
  Check,
  Copy,
  ExternalLink,
  Info,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  Scene3DBoundary,
  Scene3DSkeleton,
} from "@/components/ui/scene-3d-boundary";
import { ABOUT_PROFILE } from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

const DynamicModelQuickLookScene = dynamic(
  () =>
    import("@/components/ui/model-quick-look-scene").then(
      (m) => m.ModelQuickLookScene
    ),
  {
    ssr: false,
    loading: () => <Scene3DSkeleton className="h-full w-full rounded-xl" />,
  }
);

function StaticGlbFallback({ title }: { title: string }) {
  return (
    <div className="border-divider bg-surface flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border p-6 text-center">
      <div className="border-glass-highlight bg-os-accent-soft text-os-accent flex size-14 items-center justify-center rounded-2xl border">
        <Box className="size-7" aria-hidden="true" />
      </div>
      <div>
        <p className="text-text-primary text-xs font-semibold">{title}</p>
        <p className="text-text-muted mt-0.5 text-[11px]">
          {ABOUT_PROFILE.name} · {ABOUT_PROFILE.role}
        </p>
      </div>
    </div>
  );
}

interface PreviewViewState {
  src: string;
  zoom: number;
  rotation: number;
  panX: number;
  panY: number;
  naturalWidth: number;
  naturalHeight: number;
  showInspector: boolean;
}

const DEFAULT_PREVIEW_VIEW: PreviewViewState = {
  src: "",
  zoom: 1,
  rotation: 0,
  panX: 0,
  panY: 0,
  naturalWidth: 0,
  naturalHeight: 0,
  showInspector: false,
};

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

interface PanSession {
  pointerId: number;
  startX: number;
  startY: number;
  originPanX: number;
  originPanY: number;
}

/**
 * Exact macOS Sequoia Preview.app image viewer (`imgfile`) + 3D `.glb` Quick Look:
 * native unified Preview toolbar (Zoom −/Fit/+, Rotate ↺/↻, Inspector ⓘ, Open in New Tab),
 * click-and-drag panning when zoomed, Ctrl/Cmd+Wheel zoom, and keyboard shortcuts.
 */
export function ImgFileWindow() {
  const win = useWindowStore((s) => s.windows.imgfile);
  const isFocused = useWindowStore((s) => s.activeWindowId === "imgfile");
  const imgPayload = win.data?.kind === "img" ? win.data : null;
  const glbPayload = win.data?.kind === "glb" ? win.data : null;

  const activeSrc = imgPayload?.imageUrl ?? "";
  const [viewState, setViewState] =
    useState<PreviewViewState>(DEFAULT_PREVIEW_VIEW);
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const panRef = useRef<PanSession | null>(null);

  const view: PreviewViewState =
    viewState.src === activeSrc
      ? viewState
      : { ...DEFAULT_PREVIEW_VIEW, src: activeSrc };

  const patchView = (
    updater: (cur: PreviewViewState) => Partial<PreviewViewState>
  ) => {
    setViewState((prev) => {
      const base =
        prev.src === activeSrc
          ? prev
          : { ...DEFAULT_PREVIEW_VIEW, src: activeSrc };
      return { ...base, ...updater(base) };
    });
  };

  const applyZoom = (nextRaw: number) => {
    const nextZoom = Math.min(
      MAX_ZOOM,
      Math.max(MIN_ZOOM, Math.round(nextRaw * 100) / 100)
    );
    patchView(() => ({
      zoom: nextZoom,
      ...(nextZoom <= 1 ? { panX: 0, panY: 0 } : {}),
    }));
  };

  const resetFit = () => {
    patchView(() => ({ zoom: 1, panX: 0, panY: 0 }));
  };

  const rotateBy = (delta: number) => {
    patchView((cur) => ({ rotation: cur.rotation + delta }));
  };

  // Native Preview.app keyboard shortcuts while window is focused
  useEffect(() => {
    if (!win.isOpen || win.isMinimized || !isFocused || !imgPayload) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setViewState((prev) => {
          const base =
            prev.src === activeSrc
              ? prev
              : { ...DEFAULT_PREVIEW_VIEW, src: activeSrc };
          const nextZoom = Math.min(MAX_ZOOM, base.zoom + ZOOM_STEP);
          return { ...base, zoom: nextZoom };
        });
      } else if (e.key === "-") {
        e.preventDefault();
        setViewState((prev) => {
          const base =
            prev.src === activeSrc
              ? prev
              : { ...DEFAULT_PREVIEW_VIEW, src: activeSrc };
          const nextZoom = Math.max(MIN_ZOOM, base.zoom - ZOOM_STEP);
          return {
            ...base,
            zoom: nextZoom,
            ...(nextZoom <= 1 ? { panX: 0, panY: 0 } : {}),
          };
        });
      } else if (e.key === "0") {
        e.preventDefault();
        setViewState((prev) => {
          const base =
            prev.src === activeSrc
              ? prev
              : { ...DEFAULT_PREVIEW_VIEW, src: activeSrc };
          return { ...base, zoom: 1, panX: 0, panY: 0, rotation: 0 };
        });
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        setViewState((prev) => {
          const base =
            prev.src === activeSrc
              ? prev
              : { ...DEFAULT_PREVIEW_VIEW, src: activeSrc };
          return { ...base, rotation: base.rotation + 90 };
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [win.isOpen, win.isMinimized, isFocused, imgPayload, activeSrc]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (view.zoom <= 1 || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingPan(true);
    panRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originPanX: view.panX,
      originPanY: view.panY,
    };
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = panRef.current;
    if (!session || session.pointerId !== e.pointerId) return;
    const dx = e.clientX - session.startX;
    const dy = e.clientY - session.startY;
    patchView(() => ({
      panX: session.originPanX + dx,
      panY: session.originPanY + dy,
    }));
  };

  const finishPan = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = panRef.current;
    if (!session || session.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    panRef.current = null;
    setIsDraggingPan(false);
  };

  const headerTitle = imgPayload?.title ?? glbPayload?.title ?? win.title;
  const zoomPercent = Math.round(view.zoom * 100);
  const normalizedRotation = ((view.rotation % 360) + 360) % 360;

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-2">
      <div className="flex min-w-0 items-baseline gap-2">
        <h2 className="text-text-primary truncate text-[13px] font-semibold tracking-[-0.005em]">
          {headerTitle}
        </h2>
        {imgPayload ? (
          <span className="text-text-muted hidden shrink-0 font-mono text-[11px] tabular-nums sm:inline">
            {zoomPercent}%
          </span>
        ) : null}
      </div>

      {imgPayload ? (
        <div
          className="text-text-secondary flex shrink-0 items-center gap-0.5"
          data-no-drag
        >
          <button
            type="button"
            onClick={() => applyZoom(view.zoom - ZOOM_STEP)}
            disabled={view.zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            title="Zoom Out (−)"
            className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
          >
            <ZoomOut className="size-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={resetFit}
            aria-label="Zoom to fit"
            title="Zoom to Fit (0)"
            className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md px-1.5 py-1 font-mono text-[11px] font-medium tabular-nums transition-colors focus-visible:outline-2"
          >
            {view.zoom === 1 ? "Fit" : `${zoomPercent}%`}
          </button>

          <button
            type="button"
            onClick={() => applyZoom(view.zoom + ZOOM_STEP)}
            disabled={view.zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            title="Zoom In (+)"
            className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
          >
            <ZoomIn className="size-3.5" aria-hidden="true" />
          </button>

          <span className="bg-divider mx-1 h-4 w-px" aria-hidden="true" />

          <button
            type="button"
            onClick={() => rotateBy(-90)}
            aria-label="Rotate left"
            title="Rotate Left"
            className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => rotateBy(90)}
            aria-label="Rotate right"
            title="Rotate Right (R)"
            className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
          >
            <RotateCw className="size-3.5" aria-hidden="true" />
          </button>

          <span className="bg-divider mx-1 h-4 w-px" aria-hidden="true" />

          <button
            type="button"
            onClick={() =>
              patchView((cur) => ({ showInspector: !cur.showInspector }))
            }
            aria-label="Toggle image inspector"
            aria-pressed={view.showInspector}
            title="Show Inspector"
            className={cn(
              "focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2",
              view.showInspector
                ? "bg-os-accent-soft text-os-accent"
                : "hover:bg-surface-elevated/75 hover:text-text-primary"
            )}
          >
            <Info className="size-3.5" aria-hidden="true" />
          </button>

          <a
            href={imgPayload.imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open original image in new tab"
            title="Open in New Tab"
            className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
          >
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : glbPayload ? (
        <span className="border-divider bg-surface/70 text-os-accent rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-medium">
          3D Quick Look
        </span>
      ) : null}
    </div>
  );

  return (
    <WindowFrame
      id="imgfile"
      headerContent={headerContent}
      bodyClassName="macos-preview-canvas relative flex flex-col overflow-hidden"
    >
      {glbPayload ? (
        <div className="flex h-full w-full flex-col gap-2.5 p-4">
          <div className="border-divider bg-surface relative min-h-0 w-full flex-1 overflow-hidden rounded-xl border">
            <Scene3DBoundary
              sceneId="quicklook-glb"
              active={win.isOpen && !win.isMinimized}
              title={glbPayload.title}
              fallback={<StaticGlbFallback title={glbPayload.title} />}
            >
              <DynamicModelQuickLookScene
                modelUrl={glbPayload.modelUrl}
                isPaused={!isFocused}
              />
            </Scene3DBoundary>
          </div>
          {glbPayload.caption ? (
            <p className="text-text-secondary text-center text-xs">
              {glbPayload.caption}
            </p>
          ) : null}
        </div>
      ) : imgPayload ? (
        <div
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={finishPan}
          onPointerCancel={finishPan}
          onDoubleClick={() => applyZoom(view.zoom > 1 ? 1 : 1.75)}
          onWheel={(e) => {
            if (!e.ctrlKey && !e.metaKey) return;
            e.preventDefault();
            applyZoom(view.zoom + (e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP));
          }}
          className={cn(
            "relative flex h-full w-full flex-1 items-center justify-center overflow-hidden p-5 select-none",
            view.zoom > 1
              ? isDraggingPan
                ? "cursor-grabbing"
                : "cursor-grab"
              : "cursor-zoom-in"
          )}
        >
          <div
            style={{
              transform: `translate3d(${view.panX}px, ${view.panY}px, 0) scale(${view.zoom}) rotate(${view.rotation}deg)`,
            }}
            className={cn(
              "flex h-full w-full items-center justify-center will-change-transform",
              !isDraggingPan && "transition-transform duration-200 ease-out"
            )}
          >
            <Image
              src={imgPayload.imageUrl}
              alt={imgPayload.title}
              width={1440}
              height={960}
              draggable={false}
              onLoad={(e) => {
                const img = e.currentTarget;
                if (
                  img.naturalWidth > 0 &&
                  (view.naturalWidth !== img.naturalWidth ||
                    view.naturalHeight !== img.naturalHeight)
                ) {
                  patchView(() => ({
                    naturalWidth: img.naturalWidth,
                    naturalHeight: img.naturalHeight,
                  }));
                }
              }}
              className="shadow-window pointer-events-none h-auto max-h-full w-auto max-w-full rounded-[4px] object-contain"
            />
          </div>

          {/* Floating macOS Preview.app Inspector Overlay (toggled via ⓘ) */}
          {view.showInspector ? (
            <div className="border-glass-highlight bg-window/92 text-text-primary shadow-window-focused absolute right-3.5 bottom-3.5 z-20 w-60 rounded-xl border p-3.5 text-xs backdrop-blur-2xl">
              <div className="border-divider mb-2 flex items-center justify-between border-b pb-1.5">
                <span className="font-semibold">General Info</span>
                <button
                  type="button"
                  onClick={() => patchView(() => ({ showInspector: false }))}
                  className="text-text-muted hover:text-text-primary text-[11px]"
                >
                  Done
                </button>
              </div>
              <dl className="space-y-1.5 text-[11px]">
                <div className="flex justify-between gap-2">
                  <dt className="text-text-muted">File</dt>
                  <dd className="truncate font-medium">{imgPayload.title}</dd>
                </div>
                {view.naturalWidth > 0 ? (
                  <div className="flex justify-between gap-2">
                    <dt className="text-text-muted">Dimensions</dt>
                    <dd className="font-mono tabular-nums">
                      {view.naturalWidth} × {view.naturalHeight} px
                    </dd>
                  </div>
                ) : null}
                <div className="flex justify-between gap-2">
                  <dt className="text-text-muted">Scale</dt>
                  <dd className="font-mono tabular-nums">{zoomPercent}%</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-text-muted">Orientation</dt>
                  <dd className="font-mono tabular-nums">
                    {normalizedRotation}°
                  </dd>
                </div>
              </dl>
              {imgPayload.caption ? (
                <p className="border-divider text-text-secondary mt-2.5 border-t pt-2 text-[11px] leading-relaxed">
                  {imgPayload.caption}
                </p>
              ) : null}
            </div>
          ) : null}

          {/* Quiet Fit Hint Pill only while zoomed */}
          {view.zoom !== 1 ? (
            <button
              type="button"
              onClick={resetFit}
              className="border-glass-highlight bg-window/85 text-text-primary hover:bg-window shadow-window absolute bottom-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] tabular-nums backdrop-blur-xl transition-colors"
            >
              <Maximize2 className="size-3" aria-hidden="true" />
              <span>Reset ({zoomPercent}%)</span>
            </button>
          ) : null}
        </div>
      ) : (
        <div className="flex h-full items-center justify-center">
          <p className="text-text-muted text-xs">No preview item selected.</p>
        </div>
      )}
    </WindowFrame>
  );
}

type TextEditFont = "sans" | "serif" | "mono";

const TEXTEDIT_SIZES = [13, 14, 15, 17] as const;

/**
 * Exact macOS Sequoia TextEdit.app `.txt` viewer (`txtfile`):
 * native document title bar with Copy All, authentic TextEdit formatting toolbar
 * (Font Family switcher, Font Size stepper, Word & Line count) + subtle ruler tick
 * bar over a clean selectable document canvas.
 */
export function TxtFileWindow() {
  const win = useWindowStore((s) => s.windows.txtfile);
  const payload = useWindowStore((s) =>
    s.windows.txtfile.data?.kind === "txt" ? s.windows.txtfile.data : null
  );

  const [fontFamily, setFontFamily] = useState<TextEditFont>("sans");
  const [sizeIndex, setSizeIndex] = useState<number>(1);
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  const fontSize = TEXTEDIT_SIZES[sizeIndex] ?? 14;
  const fullText = payload
    ? [
        payload.title,
        payload.subtitle ? payload.subtitle : null,
        "",
        ...payload.paragraphs,
      ]
        .filter((line): line is string => line !== null)
        .join("\n")
    : "";

  const wordCount = payload
    ? payload.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length
    : 0;

  const isCopied = Boolean(payload && copiedTitle === payload.title);

  const handleCopyAll = () => {
    if (!payload) return;
    const titleSnap = payload.title;
    void navigator.clipboard.writeText(fullText).then(() => {
      setCopiedTitle(titleSnap);
      window.setTimeout(() => {
        setCopiedTitle((cur) => (cur === titleSnap ? null : cur));
      }, 1800);
    });
  };

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-3">
      <div className="flex min-w-0 items-baseline gap-1.5">
        <h2 className="text-text-primary truncate text-[13px] font-semibold tracking-[-0.005em]">
          {win.title}
        </h2>
        <span className="text-text-muted hidden shrink-0 text-[11px] sm:inline">
          — Locked
        </span>
      </div>

      {payload ? (
        <button
          type="button"
          data-no-drag
          onClick={handleCopyAll}
          className="text-text-secondary hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
        >
          {isCopied ? (
            <>
              <Check
                className="text-terminal-green size-3.5"
                aria-hidden="true"
              />
              <span className="text-terminal-green">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Copy Text</span>
            </>
          )}
        </button>
      ) : null}
    </div>
  );

  return (
    <WindowFrame
      id="txtfile"
      headerContent={headerContent}
      bodyClassName="bg-window-solid flex flex-col overflow-hidden"
    >
      {/* Authentic macOS TextEdit Formatting Bar + Ruler */}
      <div className="border-divider bg-surface-muted/70 text-text-secondary flex shrink-0 flex-col border-b select-none">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-1.5 text-[11px]">
          <div className="flex items-center gap-1.5">
            {/* Font Family Segmented Picker */}
            <div
              role="group"
              aria-label="Document typeface"
              className="border-divider bg-surface/80 flex items-center rounded-md border p-0.5"
            >
              {(
                [
                  { id: "sans", label: "SF Sans" },
                  { id: "serif", label: "Serif" },
                  { id: "mono", label: "Mono" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontFamily(opt.id)}
                  aria-pressed={fontFamily === opt.id}
                  className={cn(
                    "rounded-[4px] px-2 py-0.5 text-[10.5px] font-medium transition-colors",
                    fontFamily === opt.id
                      ? "bg-surface-elevated text-text-primary shadow-xs"
                      : "text-text-muted hover:text-text-primary"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <span className="bg-divider mx-0.5 h-3.5 w-px" aria-hidden="true" />

            {/* Font Size Stepper */}
            <div
              role="group"
              aria-label="Font size"
              className="border-divider bg-surface/80 flex items-center rounded-md border"
            >
              <button
                type="button"
                onClick={() => setSizeIndex((i) => Math.max(0, i - 1))}
                disabled={sizeIndex === 0}
                aria-label="Decrease font size"
                className="hover:text-text-primary px-1.5 py-0.5 disabled:opacity-35"
              >
                <Minus className="size-3" aria-hidden="true" />
              </button>
              <span className="text-text-primary w-8 text-center font-mono text-[10.5px] tabular-nums">
                {fontSize}pt
              </span>
              <button
                type="button"
                onClick={() =>
                  setSizeIndex((i) =>
                    Math.min(TEXTEDIT_SIZES.length - 1, i + 1)
                  )
                }
                disabled={sizeIndex === TEXTEDIT_SIZES.length - 1}
                aria-label="Increase font size"
                className="hover:text-text-primary px-1.5 py-0.5 disabled:opacity-35"
              >
                <Plus className="size-3" aria-hidden="true" />
              </button>
            </div>
          </div>

          <span className="text-text-muted font-mono text-[10.5px] tabular-nums">
            {wordCount} words · {payload?.paragraphs.length ?? 0} paragraphs
          </span>
        </div>

        {/* Classic macOS TextEdit Horizontal Ruler Tick Strip */}
        <div
          aria-hidden="true"
          className="macos-textedit-ruler border-divider/70 h-3 w-full border-t"
        />
      </div>

      {/* Clean Selectable TextEdit Document Canvas */}
      <div className="bg-window-solid text-text-primary flex-1 overflow-y-auto px-7 py-6 sm:px-9 sm:py-7">
        {payload ? (
          <article
            style={{ fontSize: `${fontSize}px` }}
            className={cn(
              "mx-auto max-w-[62ch] space-y-4 leading-[1.72] select-text",
              fontFamily === "mono"
                ? "font-mono"
                : fontFamily === "serif"
                  ? "font-serif"
                  : "font-sans"
            )}
          >
            <header className="border-divider space-y-1 border-b pb-4">
              <h3 className="text-text-primary text-[1.15em] font-semibold tracking-[-0.015em]">
                {payload.title}
              </h3>
              {payload.subtitle ? (
                <p className="text-text-secondary text-[0.88em]">
                  {payload.subtitle}
                </p>
              ) : null}
            </header>

            <div className="text-text-primary/90 space-y-3.5">
              {payload.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </article>
        ) : (
          <p className="text-text-muted text-xs">
            Select a text document to view.
          </p>
        )}
      </div>
    </WindowFrame>
  );
}
