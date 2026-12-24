import { create } from "zustand";
import { INITIAL_WINDOWS } from "@/config/portfolio-data";
import type {
  AppWindowId,
  ViewMode,
  WallpaperId,
  WindowPayload,
  WindowPosition,
  WindowSize,
  WindowState,
} from "@/types";

const BASE_Z_INDEX = 100;
const MAX_Z_INDEX_THRESHOLD = 850;

function createInitialWindows(): Record<AppWindowId, WindowState> {
  const entries = Object.entries(INITIAL_WINDOWS) as [
    AppWindowId,
    WindowState,
  ][];
  return Object.fromEntries(
    entries.map(([key, win]) => [
      key,
      {
        ...win,
        position: { ...win.position },
        size: { ...win.size },
      },
    ])
  ) as Record<AppWindowId, WindowState>;
}

function allocateNextZIndex(
  windows: Record<AppWindowId, WindowState>,
  currentTopZ: number,
  targetId: AppWindowId
): {
  nextTopZ: number;
  normalizedZMap?: Record<AppWindowId, number>;
} {
  if (currentTopZ < MAX_Z_INDEX_THRESHOLD) {
    return { nextTopZ: currentTopZ + 1 };
  }

  const ordered = (Object.values(windows) as WindowState[])
    .filter((w) => w.id !== targetId)
    .sort((a, b) => a.zIndex - b.zIndex);

  const normalizedZMap = {} as Record<AppWindowId, number>;
  let z = BASE_Z_INDEX;
  for (const w of ordered) {
    normalizedZMap[w.id] = z;
    z += 1;
  }
  normalizedZMap[targetId] = z;

  return { nextTopZ: z, normalizedZMap };
}

export interface WindowStoreState {
  windows: Record<AppWindowId, WindowState>;
  topZIndex: number;
  activeWindowId: AppWindowId | null;
  viewMode: ViewMode;
  wallpaperId: WallpaperId;
  soundEnabled: boolean;
  spotlightOpen: boolean;
  showreelOpen: boolean;

  openWindow: (
    id: AppWindowId,
    payload?: WindowPayload,
    titleOverride?: string
  ) => void;
  closeWindow: (id: AppWindowId) => void;
  minimizeWindow: (id: AppWindowId) => void;
  toggleMaximize: (id: AppWindowId) => void;
  focusWindow: (id: AppWindowId) => void;
  updatePosition: (id: AppWindowId, position: WindowPosition) => void;
  updateBounds: (
    id: AppWindowId,
    position: WindowPosition,
    size: WindowSize
  ) => void;
  closeTopWindow: () => void;
  setViewMode: (mode: ViewMode) => void;
  setWallpaper: (id: WallpaperId) => void;
  toggleSound: () => void;
  openSpotlight: () => void;
  closeSpotlight: () => void;
  toggleSpotlight: () => void;
  openShowreel: () => void;
  closeShowreel: () => void;
}

export const useWindowStore = create<WindowStoreState>((set) => ({
  windows: createInitialWindows(),
  topZIndex: BASE_Z_INDEX,
  activeWindowId: null,
  viewMode: "os",
  wallpaperId: "sequoia",
  soundEnabled: false,
  spotlightOpen: false,
  showreelOpen: false,

  openWindow: (id, payload, titleOverride) =>
    set((state) => {
      const target = state.windows[id];
      const { nextTopZ, normalizedZMap } = allocateNextZIndex(
        state.windows,
        state.topZIndex,
        id
      );

      const nextWindows = { ...state.windows };
      if (normalizedZMap) {
        for (const key of Object.keys(normalizedZMap) as AppWindowId[]) {
          nextWindows[key] = {
            ...nextWindows[key],
            zIndex: normalizedZMap[key],
          };
        }
      }

      nextWindows[id] = {
        ...target,
        isOpen: true,
        isMinimized: false,
        zIndex: normalizedZMap ? normalizedZMap[id] : nextTopZ,
        title: titleOverride ?? target.title,
        data: payload !== undefined ? payload : target.data,
      };

      return {
        windows: nextWindows,
        topZIndex: nextTopZ,
        activeWindowId: id,
      };
    }),

  closeWindow: (id) =>
    set((state) => {
      const target = state.windows[id];
      const nextWindows: Record<AppWindowId, WindowState> = {
        ...state.windows,
        [id]: {
          ...target,
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };

      const remaining = (Object.values(nextWindows) as WindowState[])
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);

      return {
        windows: nextWindows,
        activeWindowId:
          state.activeWindowId === id
            ? (remaining[0]?.id ?? null)
            : state.activeWindowId,
      };
    }),

  minimizeWindow: (id) =>
    set((state) => {
      const target = state.windows[id];
      const nextWindows: Record<AppWindowId, WindowState> = {
        ...state.windows,
        [id]: {
          ...target,
          isMinimized: true,
        },
      };

      const remaining = (Object.values(nextWindows) as WindowState[])
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);

      return {
        windows: nextWindows,
        activeWindowId:
          state.activeWindowId === id
            ? (remaining[0]?.id ?? null)
            : state.activeWindowId,
      };
    }),

  toggleMaximize: (id) =>
    set((state) => {
      const target = state.windows[id];
      const { nextTopZ, normalizedZMap } = allocateNextZIndex(
        state.windows,
        state.topZIndex,
        id
      );

      const nextWindows = { ...state.windows };
      if (normalizedZMap) {
        for (const key of Object.keys(normalizedZMap) as AppWindowId[]) {
          nextWindows[key] = {
            ...nextWindows[key],
            zIndex: normalizedZMap[key],
          };
        }
      }

      nextWindows[id] = {
        ...target,
        isMaximized: !target.isMaximized,
        zIndex: normalizedZMap ? normalizedZMap[id] : nextTopZ,
      };

      return {
        windows: nextWindows,
        topZIndex: nextTopZ,
        activeWindowId: id,
      };
    }),

  focusWindow: (id) =>
    set((state) => {
      const target = state.windows[id];
      if (!target.isOpen || state.activeWindowId === id) {
        return state;
      }

      const { nextTopZ, normalizedZMap } = allocateNextZIndex(
        state.windows,
        state.topZIndex,
        id
      );

      const nextWindows = { ...state.windows };
      if (normalizedZMap) {
        for (const key of Object.keys(normalizedZMap) as AppWindowId[]) {
          nextWindows[key] = {
            ...nextWindows[key],
            zIndex: normalizedZMap[key],
          };
        }
      }

      nextWindows[id] = {
        ...target,
        isMinimized: false,
        zIndex: normalizedZMap ? normalizedZMap[id] : nextTopZ,
      };

      return {
        windows: nextWindows,
        topZIndex: nextTopZ,
        activeWindowId: id,
      };
    }),

  updatePosition: (id, position) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          position,
        },
      },
    })),

  updateBounds: (id, position, size) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          position,
          size,
        },
      },
    })),

  closeTopWindow: () =>
    set((state) => {
      const openVisible = (Object.values(state.windows) as WindowState[])
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);

      const top = openVisible[0];
      if (!top) return state;

      const nextWindows: Record<AppWindowId, WindowState> = {
        ...state.windows,
        [top.id]: {
          ...top,
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };

      return {
        windows: nextWindows,
        activeWindowId: openVisible[1]?.id ?? null,
      };
    }),

  setViewMode: (viewMode) => set({ viewMode }),
  setWallpaper: (wallpaperId) => set({ wallpaperId }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  openSpotlight: () => set({ spotlightOpen: true }),
  closeSpotlight: () => set({ spotlightOpen: false }),
  toggleSpotlight: () =>
    set((state) => ({ spotlightOpen: !state.spotlightOpen })),
  openShowreel: () => set({ showreelOpen: true }),
  closeShowreel: () => set({ showreelOpen: false }),
}));

/**
 * Atomic selector indicating whether any open, unminimized window is currently maximized.
 */
export function useHasMaximizedWindow(): boolean {
  return useWindowStore((state) =>
    (Object.values(state.windows) as WindowState[]).some(
      (w) => w.isOpen && !w.isMinimized && w.isMaximized
    )
  );
}
