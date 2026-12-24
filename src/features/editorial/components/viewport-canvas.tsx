"use client";

import * as React from "react";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import {
  Canvas,
  useThree,
  type CanvasProps,
  type RootState,
} from "@react-three/fiber";
import { Box, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Minimal React 19-safe `<Suspense>` fallback inside R3F `<Canvas>`.
 * Avoids `@react-three/drei`'s `<Html>` portal unmount race during React 19
 * concurrent renders while assets stream in.
 */
export function EditorialCanvasLoader() {
  return null;
}

const subscribeNoop = () => () => {};
let cachedEditorialWebGL: boolean | null = null;

function getWebGLSnapshot(): boolean {
  if (cachedEditorialWebGL !== null) return cachedEditorialWebGL;
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedEditorialWebGL = Boolean(gl);
  } catch {
    cachedEditorialWebGL = false;
  }
  return cachedEditorialWebGL;
}

/**
 * Global single-active-WebGL coordinator enforcing strictly `<= 1` active
 * `<Canvas>` context across the entire page at any moment.
 */
const visibleCanvasScores = new Map<string, number>();
let activeCanvasId: string | null = null;
const activeCanvasListeners = new Set<() => void>();

function recomputeActiveCanvas() {
  let bestId: string | null = null;
  let bestScore = -1;
  for (const [id, score] of visibleCanvasScores.entries()) {
    if (score > bestScore) {
      bestScore = score;
      bestId = id;
    }
  }
  if (bestId !== activeCanvasId) {
    activeCanvasId = bestId;
    for (const listener of activeCanvasListeners) {
      listener();
    }
  }
}

function setCanvasVisibility(id: string, visible: boolean, ratio: number) {
  if (visible) {
    visibleCanvasScores.set(id, ratio + 0.01);
  } else {
    visibleCanvasScores.delete(id);
  }
  recomputeActiveCanvas();
}

function subscribeActiveCanvas(listener: () => void) {
  activeCanvasListeners.add(listener);
  return () => {
    activeCanvasListeners.delete(listener);
  };
}

function getActiveCanvasSnapshot(): string | null {
  return activeCanvasId;
}

/**
 * Releases renderer VRAM, render lists, and WebGL context cleanly when a
 * `<Canvas>` yields the active slot or unmounts on route navigation without
 * corrupting cached `useGLTF`/`useTexture` CPU objects for instant re-entry.
 */
function RendererDisposalGuard() {
  const { gl } = useThree();

  useEffect(() => {
    return () => {
      try {
        gl.renderLists?.dispose();
        gl.dispose();
        const ctx = gl.getContext?.();
        if (ctx && !ctx.isContextLost()) {
          gl.forceContextLoss?.();
        }
      } catch {
        // Ignore cleanup races if context was already lost
      }
    };
  }, [gl]);

  return null;
}

interface CanvasErrorBoundaryProps {
  label: string;
  children: React.ReactNode;
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends React.Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-editorial-surface text-editorial-text-600 flex h-full w-full flex-col items-center justify-center gap-2 rounded-lg p-6 text-center">
          <Box className="size-6 opacity-70" aria-hidden="true" />
          <p className="text-xs">Unable to render {this.props.label} 3D view</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="border-editorial-muted bg-editorial-elevated text-editorial-text inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export interface ViewportCanvasProps extends Omit<CanvasProps, "frameloop"> {
  label: string;
  containerClassName?: string;
  /** Optional callback fired once the WebGL renderer renders its first frame. */
  onReady?: () => void;
  /** Optional callback notified whenever this canvas activates or yields the single WebGL slot. */
  onActiveChange?: (active: boolean) => void;
  /** Register visible immediately on mount when parent already gated visibility. */
  eagerMount?: boolean;
}

/**
 * Isolated R3F `<Canvas>` wrapper enforcing strictly `<= 1` active WebGL
 * context across the page at all times.
 *
 * - Kept strictly separate from `editorial-ui.tsx` so importing `EditorialButton`
 *   never pulls `three` or `@react-three/fiber` into initial client chunks.
 * - Unmounts & disposes renderer/WebGL context cleanly whenever another 3D
 *   section takes focus or the route unmounts.
 */
export function ViewportCanvas({
  label,
  containerClassName,
  className,
  children,
  dpr = [1, 1.5],
  gl,
  onCreated,
  onReady,
  onActiveChange,
  eagerMount = false,
  ...canvasProps
}: ViewportCanvasProps) {
  const canvasId = useId();
  const hostRef = useRef<HTMLDivElement>(null);

  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    () => false
  );

  const currentActiveId = useSyncExternalStore(
    subscribeActiveCanvas,
    getActiveCanvasSnapshot,
    () => null
  );

  const isActive = currentActiveId === canvasId;

  useEffect(() => {
    const el = hostRef.current;
    if (eagerMount) {
      setCanvasVisibility(canvasId, true, 1);
    }

    if (!el || typeof IntersectionObserver === "undefined") {
      setCanvasVisibility(canvasId, true, 1);
      return () => {
        setCanvasVisibility(canvasId, false, 0);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let visible = false;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible = true;
            if (entry.intersectionRatio > maxRatio) {
              maxRatio = entry.intersectionRatio;
            }
          }
        }
        setCanvasVisibility(canvasId, visible, maxRatio);
      },
      { rootMargin: "160px 0px", threshold: [0, 0.15, 0.4, 0.75] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      setCanvasVisibility(canvasId, false, 0);
    };
  }, [canvasId, eagerMount]);

  useEffect(() => {
    onActiveChange?.(isActive);
  }, [isActive, onActiveChange]);

  const handleCreated = (state: RootState) => {
    onCreated?.(state);
    if (onReady) {
      window.requestAnimationFrame(() => {
        onReady();
      });
    }
  };

  return (
    <div
      ref={hostRef}
      role="region"
      aria-label={label}
      className={cn("relative h-full w-full", containerClassName)}
    >
      {!webglSupported ? (
        <div className="bg-editorial-surface text-editorial-text-600 flex h-full w-full flex-col items-center justify-center gap-2 rounded-lg p-6 text-center">
          <Box className="size-6 opacity-60" aria-hidden="true" />
          <p className="text-xs">3D {label} requires WebGL support.</p>
        </div>
      ) : isActive ? (
        <CanvasErrorBoundary label={label}>
          <Canvas
            className={cn("h-full w-full", className)}
            dpr={dpr}
            frameloop="always"
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              ...(typeof gl === "object" && gl !== null ? gl : {}),
            }}
            onCreated={handleCreated}
            {...canvasProps}
          >
            <RendererDisposalGuard />
            {children}
          </Canvas>
        </CanvasErrorBoundary>
      ) : null}
    </div>
  );
}
