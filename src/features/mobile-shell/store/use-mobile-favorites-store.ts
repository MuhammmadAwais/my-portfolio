import { create } from "zustand";
import { DEMO_PROJECTS } from "@/config/portfolio-data";

const FAVORITES_STORAGE_KEY = "awais-os-photos-favorites-v1";
const DEFAULT_FAVORITE_IDS: readonly string[] = DEMO_PROJECTS.flatMap((p) => {
  const firstId = p.caseStudy.gallerySlides?.[0]?.id;
  return firstId ? [firstId] : [];
});

interface MobileFavoritesState {
  favoriteIds: readonly string[];
  hydrated: boolean;
  hydrate: () => void;
  toggle: (id: string) => void;
}

/**
 * Isolated iOS Photos favorites store loaded lazily only when Photos or
 * Quick Look Photo Viewer opens — keeps `zustand` and `portfolio-data` out
 * of the `/os` Mobile home screen initial chunk.
 */
export const useMobileFavoritesStore = create<MobileFavoritesState>((set) => ({
  favoriteIds: DEFAULT_FAVORITE_IDS,
  hydrated: false,
  hydrate: () =>
    set((state) => {
      if (state.hydrated || typeof window === "undefined") {
        return { hydrated: true };
      }
      try {
        const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
        if (!raw) return { hydrated: true };
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (x): x is string => typeof x === "string"
          );
          return { favoriteIds: valid, hydrated: true };
        }
      } catch {
        // Ignore storage error
      }
      return { hydrated: true };
    }),
  toggle: (id) =>
    set((state) => {
      const exists = state.favoriteIds.includes(id);
      const next = exists
        ? state.favoriteIds.filter((item) => item !== id)
        : [...state.favoriteIds, id];
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            FAVORITES_STORAGE_KEY,
            JSON.stringify(next)
          );
        } catch {
          // Ignore storage error
        }
      }
      return { favoriteIds: next };
    }),
}));
