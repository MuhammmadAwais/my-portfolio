"use client";

import * as React from "react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { Box, RotateCcw } from "lucide-react";
import { create } from "zustand";
import { cn } from "@/lib/utils";

interface Active3DSceneState {
  activeSceneId: string | null;
  claimScene: (id: string) => void;
  releaseScene: (id: string) => void;
}

/**
 * Global single-canvas arbiter enforcing the 95+ Lighthouse rule:
 * at most ONE active WebGL `<Canvas>` mounted across all OS windows at any time.
 */
const useActive3DSceneStore = create<Active3DSceneState>((set) => ({
  activeSceneId: null,
  claimScene: (id) => set({ activeSceneId: id }),
  releaseScene: (id) =>
    set((state) =>
      state.activeSceneId === id ? { activeSceneId: null } : state
    ),
}));

const subscribeNoop = () => () => {};
let cachedWebGLSupport: boolean | null = null;

function getWebGLSupportSnapshot(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

export function Scene3DSkeleton({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading 3D scene"
      className={cn(
        "border-divider bg-surface-muted/70 flex h-full w-full animate-pulse flex-col items-center justify-center gap-2 rounded-2xl border p-4",
        className
      )}
    >
      <Box className="text-text-muted size-6" aria-hidden="true" />
      <span className="text-text-muted font-mono text-[11px]">
        Initializing WebGL viewport…
      </span>
    </div>
  );
}

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center">
          {this.props.fallback}
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="border-glass-border bg-window/85 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring mt-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md focus-visible:outline-2"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Retry 3D View
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export interface Scene3DBoundaryProps {
  sceneId: string;
  active: boolean;
  title: string;
  fallback: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/**
 * Resilient client boundary wrapping lazy-loaded React Three Fiber canvases:
 * detects WebGL support, respects `prefers-reduced-motion`, enforces single
 * active WebGL `<Canvas>` across windows, and isolates runtime WebGL errors.
 */
export function Scene3DBoundary({
  sceneId,
  active,
  title,
  fallback,
  className,
  children,
}: Scene3DBoundaryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [reducedMotionOptIn, setReducedMotionOptIn] = useState(false);

  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSupportSnapshot,
    () => false
  );

  const activeSceneId = useActive3DSceneStore((s) => s.activeSceneId);

  const motionAllowed = !prefersReducedMotion || reducedMotionOptIn;

  useEffect(() => {
    if (!active || !webglSupported || !motionAllowed) {
      useActive3DSceneStore.getState().releaseScene(sceneId);
      return;
    }

    useActive3DSceneStore.getState().claimScene(sceneId);
    return () => {
      useActive3DSceneStore.getState().releaseScene(sceneId);
    };
  }, [active, sceneId, webglSupported, motionAllowed]);

  if (!active) return null;

  if (!webglSupported) {
    return (
      <div className={cn("relative h-full w-full", className)}>{fallback}</div>
    );
  }

  if (!motionAllowed) {
    return (
      <div className={cn("relative h-full w-full", className)}>
        {fallback}
        <button
          type="button"
          onClick={() => setReducedMotionOptIn(true)}
          className="border-glass-highlight bg-window/85 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-xl focus-visible:outline-2"
        >
          <Box className="size-3" aria-hidden="true" />
          <span>Enable 3D {title}</span>
        </button>
      </div>
    );
  }

  const ownsWebGLSlot = activeSceneId === sceneId;

  if (!ownsWebGLSlot) {
    return (
      <div className={cn("relative h-full w-full", className)}>
        {fallback}
        <button
          type="button"
          onClick={() => useActive3DSceneStore.getState().claimScene(sceneId)}
          className="border-glass-highlight bg-window/85 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-xl focus-visible:outline-2"
        >
          <Box className="size-3" aria-hidden="true" />
          <span>Activate 3D</span>
        </button>
      </div>
    );
  }

  return (
    <div
      role="region"
      className={cn("relative h-full w-full", className)}
      aria-label={title}
    >
      <SceneErrorBoundary fallback={fallback}>{children}</SceneErrorBoundary>
    </div>
  );
}
