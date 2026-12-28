import { create } from "zustand";
import { INITIAL_WINDOWS } from "@/config/portfolio-data";
import { trackEvent } from "@/lib/analytics";
import type {
  AppWindowId,
  WallpaperId,
  WindowPayload,
  WindowPosition,
  WindowSize,
  WindowState,
} from "@/types";

const BASE_Z_INDEX = 100;
const MAX_Z_INDEX_THRESHOLD = 850;
const MENU_BAR_HEIGHT = 36;
const WINDOW_PREFS_STORAGE_KEY = "awais-os-window-prefs-v1";

interface PersistedWindowPref {
  isMaximized: boolean;
  position: WindowPosition;
  size: WindowSize;
}

interface PersistedWorkspacePrefs {
  windows?: Partial<Record<AppWindowId, PersistedWindowPref>>;
  quicktimeFullscreen?: boolean;
}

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

function persistWorkspacePrefs(
  windows: Record<AppWindowId, WindowState>,
  quicktimeFullscreen: boolean
): void {
  if (typeof window === "undefined") return;
  try {
    const serialized: Partial<Record<AppWindowId, PersistedWindowPref>> = {};
    for (const key of Object.keys(windows) as AppWindowId[]) {
      const w = windows[key];
      serialized[key] = {
        isMaximized: w.isMaximized,
        position: { x: Math.round(w.position.x), y: Math.round(w.position.y) },
        size: {
          width: Math.round(w.size.width),
          height: Math.round(w.size.height),
        },
      };
    }
    const payload: PersistedWorkspacePrefs = {
      windows: serialized,
      quicktimeFullscreen,
    };
    window.localStorage.setItem(
      WINDOW_PREFS_STORAGE_KEY,
      JSON.stringify(payload)
    );
  } catch {
    // Storage quota or private browsing mode — continue gracefully in-memory
  }
}

function readWorkspacePrefs(): PersistedWorkspacePrefs | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(WINDOW_PREFS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    return parsed as PersistedWorkspacePrefs;
  } catch {
    return null;
  }
}

function clampRestoredGeometry(
  position: WindowPosition,
  size: WindowSize
): { position: WindowPosition; size: WindowSize } {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;

  const maxW = Math.max(360, vw - 16);
  const maxH = Math.max(260, vh - MENU_BAR_HEIGHT - 16);
  const width = Math.min(maxW, Math.max(360, size.width));
  const height = Math.min(maxH, Math.max(260, size.height));

  const maxX = Math.max(8, vw - Math.min(width, 160));
  const maxY = Math.max(MENU_BAR_HEIGHT + 8, vh - 64);
  const x = Math.min(maxX, Math.max(8, position.x));
  const y = Math.min(maxY, Math.max(MENU_BAR_HEIGHT + 8, position.y));

  return { position: { x, y }, size: { width, height } };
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
  wallpaperId: WallpaperId;
  soundEnabled: boolean;
  spotlightOpen: boolean;
  showreelOpen: boolean;
  quicktimeFullscreen: boolean;
  prefsHydrated: boolean;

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
  hydrateWindowPrefs: () => void;
  resetWindowLayouts: () => void;
  setWallpaper: (id: WallpaperId) => void;
  toggleSound: () => void;
  openSpotlight: () => void;
  closeSpotlight: () => void;
  toggleSpotlight: () => void;
  openShowreel: () => void;
  closeShowreel: () => void;
  setQuicktimeFullscreen: (next: boolean) => void;
  toggleQuicktimeFullscreen: () => void;
}

export const useWindowStore = create<WindowStoreState>((set) => ({
  windows: createInitialWindows(),
  topZIndex: BASE_Z_INDEX,
  activeWindowId: null,
  wallpaperId: "sequoia",
  soundEnabled: false,
  spotlightOpen: false,
  showreelOpen: false,
  quicktimeFullscreen: false,
  prefsHydrated: false,

  openWindow: (id, payload, titleOverride) =>
    set((state) => {
      const target = state.windows[id];
      if (!target.isOpen) {
        trackEvent("os_window_opened", {
          appId: id,
          surface: "desktop",
        });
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
      // Preserve `isMaximized`, `position`, and `size` so reopening remembers the user's last state
      const nextWindows: Record<AppWindowId, WindowState> = {
        ...state.windows,
        [id]: {
          ...target,
          isOpen: false,
          isMinimized: false,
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

      persistWorkspacePrefs(nextWindows, state.quicktimeFullscreen);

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
    set((state) => {
      const nextWindows: Record<AppWindowId, WindowState> = {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          position,
        },
      };
      persistWorkspacePrefs(nextWindows, state.quicktimeFullscreen);
      return { windows: nextWindows };
    }),

  updateBounds: (id, position, size) =>
    set((state) => {
      const nextWindows: Record<AppWindowId, WindowState> = {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          position,
          size,
        },
      };
      persistWorkspacePrefs(nextWindows, state.quicktimeFullscreen);
      return { windows: nextWindows };
    }),

  closeTopWindow: () =>
    set((state) => {
      const openVisible = (Object.values(state.windows) as WindowState[])
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);

      const top = openVisible[0];
      if (!top) return state;

      // Preserve `isMaximized` so reopening recalls the user's previous fullscreen mode
      const nextWindows: Record<AppWindowId, WindowState> = {
        ...state.windows,
        [top.id]: {
          ...top,
          isOpen: false,
          isMinimized: false,
        },
      };

      return {
        windows: nextWindows,
        activeWindowId: openVisible[1]?.id ?? null,
      };
    }),

  hydrateWindowPrefs: () =>
    set((state) => {
      if (state.prefsHydrated) return state;
      const saved = readWorkspacePrefs();
      if (!saved) return { prefsHydrated: true };

      const nextWindows = { ...state.windows };
      if (saved.windows) {
        for (const key of Object.keys(nextWindows) as AppWindowId[]) {
          const pref = saved.windows[key];
          if (!pref) continue;
          const hasValidPos =
            pref.position &&
            Number.isFinite(pref.position.x) &&
            Number.isFinite(pref.position.y);
          const hasValidSize =
            pref.size &&
            Number.isFinite(pref.size.width) &&
            Number.isFinite(pref.size.height);

          const restored = clampRestoredGeometry(
            hasValidPos ? pref.position : nextWindows[key].position,
            hasValidSize ? pref.size : nextWindows[key].size
          );

          nextWindows[key] = {
            ...nextWindows[key],
            isMaximized:
              typeof pref.isMaximized === "boolean"
                ? pref.isMaximized
                : nextWindows[key].isMaximized,
            position: restored.position,
            size: restored.size,
          };
        }
      }

      return {
        windows: nextWindows,
        quicktimeFullscreen:
          typeof saved.quicktimeFullscreen === "boolean"
            ? saved.quicktimeFullscreen
            : state.quicktimeFullscreen,
        prefsHydrated: true,
      };
    }),

  resetWindowLayouts: () =>
    set((state) => {
      if (typeof window !== "undefined") {
        try {
          window.localStorage.removeItem(WINDOW_PREFS_STORAGE_KEY);
        } catch {
          // Ignore storage error
        }
      }
      const defaults = createInitialWindows();
      const nextWindows = { ...state.windows };
      for (const key of Object.keys(nextWindows) as AppWindowId[]) {
        nextWindows[key] = {
          ...nextWindows[key],
          isMaximized: false,
          position: { ...defaults[key].position },
          size: { ...defaults[key].size },
        };
      }
      return {
        windows: nextWindows,
        quicktimeFullscreen: false,
      };
    }),

  setWallpaper: (wallpaperId) => set({ wallpaperId }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  openSpotlight: () => set({ spotlightOpen: true }),
  closeSpotlight: () => set({ spotlightOpen: false }),
  toggleSpotlight: () =>
    set((state) => ({ spotlightOpen: !state.spotlightOpen })),
  openShowreel: () => {
    trackEvent("video_played", {
      videoId: "showreel",
      surface: "showreel_widget",
    });
    set({ showreelOpen: true });
  },
  closeShowreel: () => set({ showreelOpen: false }),
  setQuicktimeFullscreen: (next) =>
    set((state) => {
      persistWorkspacePrefs(state.windows, next);
      return { quicktimeFullscreen: next };
    }),
  toggleQuicktimeFullscreen: () =>
    set((state) => {
      const next = !state.quicktimeFullscreen;
      persistWorkspacePrefs(state.windows, next);
      return { quicktimeFullscreen: next };
    }),
}));

/**
 * Atomic selector indicating whether any open, unminimized window is currently
 * in windowed fullscreen (used by `MacosDock` for auto-hide and wallpapers).
 */
export function useHasMaximizedWindow(): boolean {
  return useWindowStore((state) =>
    (Object.values(state.windows) as WindowState[]).some(
      (w) => w.isOpen && !w.isMinimized && w.isMaximized
    )
  );
}
