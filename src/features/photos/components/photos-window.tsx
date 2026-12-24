"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  ChevronLeft,
  Copy,
  Cpu,
  Eye,
  Folder,
  FolderOpen,
  Heart,
  Images,
  Info,
  LayoutGrid,
  PanelLeft,
  RectangleHorizontal,
  Search,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { create } from "zustand";
import {
  useMacosMenuStore,
  type ContextMenuEntry,
} from "@/components/ui/macos-context-menu";
import { DEMO_PROJECTS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";
import type { PreviewImageItem } from "@/types";

interface PhotoLibraryItem {
  id: string;
  title: string;
  img: string;
  projectSlug: string;
  projectShortName: string;
  projectName: string;
  year: string;
  surfaceLabel: string;
  caption: string;
  isHighlight: boolean;
  isSystem: boolean;
}

const SYSTEM_KEYWORDS =
  /admin|console|dashboard|multi|stream|whiteboard|elk|proctor|risk|budget|stripe|payout|map|gpx|moderation|seller|trading|telemetry|auth|metric|workflow|schedule/i;

function buildPhotoLibrary(): readonly PhotoLibraryItem[] {
  const seen = new Set<string>();
  const items: PhotoLibraryItem[] = [];

  for (const project of DEMO_PROJECTS) {
    const surfaceMap = new Map<string, string>(
      (project.caseStudy.featureGroups ?? []).map((g) => [g.id, g.label])
    );

    const slides = project.caseStudy.gallerySlides ?? [];
    slides.forEach((slide, idx) => {
      if (!slide.image || seen.has(slide.image)) return;
      seen.add(slide.image);

      const surfaceLabel =
        surfaceMap.get(slide.surfaceId) ?? slide.tag ?? project.shortName;
      const isHighlight = idx < 2;
      const isSystem = SYSTEM_KEYWORDS.test(
        `${slide.title} ${slide.tag} ${slide.caption} ${surfaceLabel}`
      );

      items.push({
        id: slide.id,
        title: slide.title,
        img: slide.image,
        projectSlug: project.slug,
        projectShortName: project.shortName,
        projectName: project.name,
        year: project.year,
        surfaceLabel,
        caption: slide.caption,
        isHighlight,
        isSystem,
      });
    });

    if (project.posterImage && !seen.has(project.posterImage)) {
      seen.add(project.posterImage);
      items.push({
        id: `${project.slug}-poster`,
        title: project.name,
        img: project.posterImage,
        projectSlug: project.slug,
        projectShortName: project.shortName,
        projectName: project.name,
        year: project.year,
        surfaceLabel: project.shortName,
        caption: project.tagline,
        isHighlight: true,
        isSystem: true,
      });
    }
  }

  return items;
}

const PHOTO_LIBRARY = buildPhotoLibrary();

const DEFAULT_FAVORITE_IDS: readonly string[] = DEMO_PROJECTS.flatMap((p) => {
  const firstId = p.caseStudy.gallerySlides?.[0]?.id;
  return firstId ? [firstId] : [];
});

const FAVORITES_STORAGE_KEY = "awais-os-photos-favorites-v1";

interface PhotosStoreState {
  favoriteIds: readonly string[];
  hydrated: boolean;
  hydrateFavorites: () => void;
  toggleFavorite: (id: string) => void;
}

const usePhotosStore = create<PhotosStoreState>((set) => ({
  favoriteIds: DEFAULT_FAVORITE_IDS,
  hydrated: false,

  hydrateFavorites: () =>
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

  toggleFavorite: (id) =>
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

type PhotosViewId =
  | "library"
  | "highlights"
  | "systems"
  | "favorites"
  | "albums-index"
  | `album:${string}`;

const GRID_COLUMNS_CLASS: Record<number, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-5",
};

/**
 * Exact macOS Sequoia Photos.app replica (`photos`):
 * - Indexes all 36 real screens across all 5 portfolio projects
 * - Working smart collections (`Library`, `Highlights`, `Systems`, and live
 *   `localStorage`-persisted `Favorites` with 1-click Heart badges)
 * - Real macOS `ALBUMS` folder structure (`All Albums` cover grid + 5 project folders)
 * - Native toolbar: sidebar toggle, Grid Zoom density slider, Square/Aspect toggle,
 *   selected-photo Heart & Info controls, live search, and right-click context menus
 * - Double-click or Space opens Preview.app loaded with the entire active album
 */
export function PhotosWindow() {
  const openWindow = useWindowStore((s) => s.openWindow);
  const win = useWindowStore((s) => s.windows.photos);
  const isFocused = useWindowStore((s) => s.activeWindowId === "photos");
  const openMenu = useMacosMenuStore((s) => s.openMenu);
  const openInfo = useMacosMenuStore((s) => s.openInfo);

  const favoriteIds = usePhotosStore((s) => s.favoriteIds);
  const hydrateFavorites = usePhotosStore((s) => s.hydrateFavorites);
  const toggleFavorite = usePhotosStore((s) => s.toggleFavorite);

  const [activeView, setActiveView] = useState<PhotosViewId>("library");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showSidebar, setShowSidebar] = useState(true);
  const [query, setQuery] = useState("");
  const [gridDensity, setGridDensity] = useState<number>(3); // 2=large, 5=compact
  const [aspectMode, setAspectMode] = useState<"aspect" | "square">("aspect");

  useEffect(() => {
    hydrateFavorites();
  }, [hydrateFavorites]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const counts = useMemo(
    () => ({
      library: PHOTO_LIBRARY.length,
      highlights: PHOTO_LIBRARY.filter((p) => p.isHighlight).length,
      systems: PHOTO_LIBRARY.filter((p) => p.isSystem).length,
      favorites: PHOTO_LIBRARY.filter((p) => favoriteSet.has(p.id)).length,
    }),
    [favoriteSet]
  );

  const albums = useMemo(
    () =>
      DEMO_PROJECTS.map((project) => {
        const photos = PHOTO_LIBRARY.filter(
          (item) => item.projectSlug === project.slug
        );
        return {
          slug: project.slug,
          shortName: project.shortName,
          name: project.name,
          year: project.year,
          cover: photos[0]?.img ?? project.posterImage,
          count: photos.length,
        };
      }),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();

  const visiblePhotos = useMemo(() => {
    let base: readonly PhotoLibraryItem[] = PHOTO_LIBRARY;

    if (activeView === "highlights") {
      base = PHOTO_LIBRARY.filter((p) => p.isHighlight);
    } else if (activeView === "systems") {
      base = PHOTO_LIBRARY.filter((p) => p.isSystem);
    } else if (activeView === "favorites") {
      base = PHOTO_LIBRARY.filter((p) => favoriteSet.has(p.id));
    } else if (activeView.startsWith("album:")) {
      const slug = activeView.slice("album:".length);
      base = PHOTO_LIBRARY.filter((p) => p.projectSlug === slug);
    }

    if (!normalizedQuery) return base;
    return base.filter(
      (p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.projectName.toLowerCase().includes(normalizedQuery) ||
        p.projectShortName.toLowerCase().includes(normalizedQuery) ||
        p.surfaceLabel.toLowerCase().includes(normalizedQuery) ||
        p.caption.toLowerCase().includes(normalizedQuery)
    );
  }, [activeView, favoriteSet, normalizedQuery]);

  const selectedPhoto = useMemo(
    () => visiblePhotos.find((p) => p.id === selectedId) ?? null,
    [visiblePhotos, selectedId]
  );

  const openPhotoInPreview = useCallback(
    (index: number) => {
      const target = visiblePhotos[index];
      if (!target) return;
      const items: PreviewImageItem[] = visiblePhotos.map((p) => ({
        title: p.title,
        imageUrl: p.img,
        caption: `${p.projectShortName} · ${p.surfaceLabel} — ${p.caption}`,
      }));

      openWindow(
        "imgfile",
        {
          kind: "img",
          title: target.title,
          imageUrl: target.img,
          caption: `${target.projectShortName} · ${target.surfaceLabel} — ${target.caption}`,
          items,
          initialIndex: index,
        },
        `${target.projectShortName} — Preview`
      );
    },
    [visiblePhotos, openWindow]
  );

  const inspectPhotoInfo = useCallback(
    (photo: PhotoLibraryItem, idx: number) => {
      const projectUrl = `${SITE_CONFIG.url}/projects/${photo.projectSlug}`;
      openInfo({
        title: photo.title,
        kind: "Portfolio Screen Capture",
        icon: "/assets/apps/photos.png",
        subtitle: photo.projectName,
        rows: [
          { label: "Album", value: photo.projectShortName },
          { label: "Surface", value: photo.surfaceLabel },
          { label: "Year", value: photo.year },
          {
            label: "Favorite",
            value: favoriteSet.has(photo.id) ? "Yes ♥" : "No",
          },
        ],
        summary: photo.caption,
        primaryAction: {
          label: "Open in Preview",
          onClick: () => openPhotoInPreview(idx),
        },
        copyUrl: projectUrl,
      });
    },
    [favoriteSet, openInfo, openPhotoInPreview]
  );

  // Keyboard shortcuts while Photos window is focused: Space/Enter opens Preview, '.' toggles Favorite
  useEffect(() => {
    if (!win.isOpen || win.isMinimized || !isFocused || !selectedPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const idx = visiblePhotos.findIndex((p) => p.id === selectedPhoto.id);
      if (idx < 0) return;

      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        openPhotoInPreview(idx);
      } else if (e.key === ".") {
        e.preventDefault();
        toggleFavorite(selectedPhoto.id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    win.isOpen,
    win.isMinimized,
    isFocused,
    selectedPhoto,
    visiblePhotos,
    openPhotoInPreview,
    toggleFavorite,
  ]);

  const handlePhotoContextMenu = (
    photo: PhotoLibraryItem,
    idx: number,
    e: React.MouseEvent<HTMLElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedId(photo.id);

    const isFav = favoriteSet.has(photo.id);
    const projectUrl = `${SITE_CONFIG.url}/projects/${photo.projectSlug}`;

    const entries: ContextMenuEntry[] = [
      {
        kind: "item",
        id: "open-preview",
        label: "Open in Preview",
        shortcut: "Space",
        icon: <Eye className="size-3.5" />,
        onSelect: () => openPhotoInPreview(idx),
      },
      {
        kind: "item",
        id: "toggle-fav",
        label: isFav ? "Remove from Favorites" : "Add to Favorites",
        shortcut: ".",
        icon: (
          <Heart
            className={cn("size-3.5", isFav && "fill-os-danger text-os-danger")}
          />
        ),
        onSelect: () => toggleFavorite(photo.id),
      },
      { kind: "separator", id: "sep-1" },
      {
        kind: "item",
        id: "open-case-study",
        label: "Open Case Study in Safari",
        icon: <BookOpen className="size-3.5" />,
        onSelect: () =>
          openWindow(
            "safari",
            { kind: "project", slug: photo.projectSlug },
            "Safari — Case Studies"
          ),
      },
      {
        kind: "item",
        id: "open-album",
        label: `Show in ${photo.projectShortName} Album`,
        icon: <FolderOpen className="size-3.5" />,
        onSelect: () => setActiveView(`album:${photo.projectSlug}`),
      },
      { kind: "separator", id: "sep-2" },
      {
        kind: "item",
        id: "photo-info",
        label: "Get Info",
        shortcut: "⌘I",
        icon: <Info className="size-3.5" />,
        onSelect: () => inspectPhotoInfo(photo, idx),
      },
      {
        kind: "item",
        id: "copy-link",
        label: "Copy Project Link",
        icon: <Copy className="size-3.5" />,
        onSelect: () => void navigator.clipboard.writeText(projectUrl),
      },
    ];

    openMenu(e.clientX, e.clientY, entries);
  };

  const viewTitle = (() => {
    if (activeView === "library") return "Library";
    if (activeView === "highlights") return "Highlights";
    if (activeView === "systems") return "Systems";
    if (activeView === "favorites") return "Favorites";
    if (activeView === "albums-index") return "Albums";
    const slug = activeView.slice("album:".length);
    return albums.find((a) => a.slug === slug)?.shortName ?? "Album";
  })();

  const isInsideAlbum = activeView.startsWith("album:");
  const isAlbumsGrid = activeView === "albums-index" && !normalizedQuery;

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-2">
      {/* Left: Sidebar Toggle, Album Back, Active Title & Count */}
      <div className="flex min-w-0 items-center gap-1.5">
        <button
          type="button"
          data-no-drag
          onClick={() => setShowSidebar((v) => !v)}
          aria-label="Toggle Photos sidebar"
          aria-pressed={showSidebar}
          className={cn(
            "focus-visible:outline-ring hidden rounded-md p-1.5 transition-colors focus-visible:outline-2 sm:inline-flex",
            showSidebar
              ? "bg-surface-elevated/80 text-text-primary"
              : "text-text-secondary hover:bg-surface-elevated/60 hover:text-text-primary"
          )}
        >
          <PanelLeft className="size-3.5" aria-hidden="true" />
        </button>

        {isInsideAlbum ? (
          <button
            type="button"
            data-no-drag
            onClick={() => setActiveView("albums-index")}
            aria-label="Back to Albums"
            className="text-text-secondary hover:bg-surface-elevated/70 hover:text-text-primary focus-visible:outline-ring inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 text-xs transition-colors focus-visible:outline-2"
          >
            <ChevronLeft className="size-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Albums</span>
          </button>
        ) : null}

        <div className="flex min-w-0 items-baseline gap-2">
          <h2 className="text-text-primary truncate text-[13px] font-semibold tracking-[-0.005em]">
            {viewTitle}
          </h2>
          <span className="text-text-muted hidden shrink-0 font-mono text-[11px] tabular-nums md:inline">
            {isAlbumsGrid
              ? `${albums.length} albums`
              : `${visiblePhotos.length} ${visiblePhotos.length === 1 ? "photo" : "photos"}`}
          </span>
        </div>
      </div>

      {/* Center: Authentic macOS Photos Grid Zoom Slider & Aspect Toggle */}
      {!isAlbumsGrid ? (
        <div
          className="text-text-secondary hidden items-center gap-1.5 lg:flex"
          data-no-drag
        >
          <button
            type="button"
            onClick={() => setGridDensity((d) => Math.min(5, d + 1))}
            disabled={gridDensity >= 5}
            aria-label="Smaller thumbnails"
            className="hover:text-text-primary rounded p-1 disabled:opacity-35"
          >
            <ZoomOut className="size-3.5" aria-hidden="true" />
          </button>
          <input
            type="range"
            min={2}
            max={5}
            step={1}
            value={7 - gridDensity}
            onChange={(e) => setGridDensity(7 - Number(e.target.value))}
            aria-label="Thumbnail size"
            className="accent-os-accent h-1 w-16 cursor-pointer"
          />
          <button
            type="button"
            onClick={() => setGridDensity((d) => Math.max(2, d - 1))}
            disabled={gridDensity <= 2}
            aria-label="Larger thumbnails"
            className="hover:text-text-primary rounded p-1 disabled:opacity-35"
          >
            <ZoomIn className="size-3.5" aria-hidden="true" />
          </button>

          <span className="bg-divider mx-1 h-4 w-px" aria-hidden="true" />

          <button
            type="button"
            onClick={() =>
              setAspectMode((m) => (m === "aspect" ? "square" : "aspect"))
            }
            aria-label={
              aspectMode === "aspect"
                ? "Switch to square grid"
                : "Switch to aspect ratio grid"
            }
            title={
              aspectMode === "aspect" ? "Square Grid" : "Aspect Ratio Grid"
            }
            className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
          >
            {aspectMode === "aspect" ? (
              <LayoutGrid className="size-3.5" aria-hidden="true" />
            ) : (
              <RectangleHorizontal className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      ) : null}

      {/* Right: Favorite Selected, Info, and Live Search */}
      <div className="flex shrink-0 items-center gap-1" data-no-drag>
        {selectedPhoto ? (
          <>
            <button
              type="button"
              onClick={() => toggleFavorite(selectedPhoto.id)}
              aria-label={
                favoriteSet.has(selectedPhoto.id)
                  ? "Remove from Favorites"
                  : "Add to Favorites"
              }
              title="Toggle Favorite (.)"
              className="text-text-secondary hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
            >
              <Heart
                className={cn(
                  "size-3.5 transition-colors",
                  favoriteSet.has(selectedPhoto.id) &&
                    "fill-os-danger text-os-danger"
                )}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = visiblePhotos.findIndex(
                  (p) => p.id === selectedPhoto.id
                );
                if (idx >= 0) inspectPhotoInfo(selectedPhoto, idx);
              }}
              aria-label="Photo Info"
              title="Get Info"
              className="text-text-secondary hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
            >
              <Info className="size-3.5" aria-hidden="true" />
            </button>
          </>
        ) : null}

        <div className="relative flex items-center">
          <Search
            className="text-text-muted pointer-events-none absolute left-2.5 size-3.5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search photos…"
            aria-label="Search photos"
            className="border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-7 w-28 rounded-lg border pr-2.5 pl-7 text-xs transition-all focus:w-40 focus-visible:outline-2 sm:w-36"
          />
        </div>
      </div>
    </div>
  );

  return (
    <WindowFrame
      id="photos"
      headerContent={headerContent}
      bodyClassName="flex flex-col overflow-hidden sm:flex-row"
    >
      {/* Authentic macOS Sequoia Photos Sidebar (PHOTOS + ALBUMS) */}
      {showSidebar ? (
        <aside
          aria-label="Photos collections and albums"
          className="border-divider bg-sidebar flex shrink-0 gap-4 overflow-x-auto border-b p-3 select-none sm:w-48 sm:flex-col sm:overflow-y-auto sm:border-r sm:border-b-0"
        >
          {/* PHOTOS Smart System Collections */}
          <div className="flex shrink-0 items-center gap-1 sm:block">
            <p className="text-text-muted mb-1.5 hidden px-2.5 text-[10.5px] font-semibold tracking-wider uppercase sm:block">
              Photos
            </p>
            <ul className="flex gap-1 sm:flex-col">
              {(
                [
                  {
                    id: "library",
                    label: "Library",
                    count: counts.library,
                    icon: Images,
                  },
                  {
                    id: "highlights",
                    label: "Highlights",
                    count: counts.highlights,
                    icon: Sparkles,
                  },
                  {
                    id: "systems",
                    label: "Systems",
                    count: counts.systems,
                    icon: Cpu,
                  },
                  {
                    id: "favorites",
                    label: "Favorites",
                    count: counts.favorites,
                    icon: Heart,
                  },
                ] as const
              ).map(({ id, label, count, icon: Icon }) => {
                const isSelected = activeView === id;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView(id);
                        setSelectedId(null);
                      }}
                      className={cn(
                        "focus-visible:outline-ring flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2",
                        isSelected
                          ? "bg-os-accent-soft text-os-accent font-medium"
                          : "text-text-secondary hover:bg-surface-elevated/55 hover:text-text-primary"
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <Icon
                          className={cn(
                            "size-3.5 shrink-0",
                            id === "favorites" && isSelected && "fill-os-accent"
                          )}
                          aria-hidden="true"
                        />
                        <span className="truncate">{label}</span>
                      </span>
                      <span className="hidden font-mono text-[10px] tabular-nums opacity-65 sm:inline">
                        {count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ALBUMS Per-Project Folder Structure */}
          <div className="hidden sm:block">
            <p className="text-text-muted mb-1.5 px-2.5 text-[10.5px] font-semibold tracking-wider uppercase">
              Albums
            </p>
            <ul className="space-y-0.5">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveView("albums-index");
                    setSelectedId(null);
                  }}
                  className={cn(
                    "focus-visible:outline-ring flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2",
                    activeView === "albums-index"
                      ? "bg-os-accent-soft text-os-accent font-medium"
                      : "text-text-secondary hover:bg-surface-elevated/55 hover:text-text-primary"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <FolderOpen
                      className="size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">All Albums</span>
                  </span>
                  <span className="font-mono text-[10px] tabular-nums opacity-65">
                    {albums.length}
                  </span>
                </button>
              </li>

              {albums.map((album) => {
                const viewKey: PhotosViewId = `album:${album.slug}`;
                const isSelected = activeView === viewKey;
                return (
                  <li key={album.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView(viewKey);
                        setSelectedId(null);
                      }}
                      className={cn(
                        "focus-visible:outline-ring flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2",
                        isSelected
                          ? "bg-surface-elevated text-text-primary font-medium"
                          : "text-text-secondary hover:bg-surface-elevated/55 hover:text-text-primary"
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <Folder
                          className="text-os-accent/85 size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{album.shortName}</span>
                      </span>
                      <span className="font-mono text-[10px] tabular-nums opacity-65">
                        {album.count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      ) : null}

      {/* Main macOS Photos Grid / Albums Workspace */}
      <div
        onClick={() => setSelectedId(null)}
        className="bg-window-solid/75 flex-1 overflow-y-auto p-4 sm:p-5"
      >
        {isAlbumsGrid ? (
          <div className="space-y-4">
            <div className="border-divider flex items-baseline justify-between border-b pb-3">
              <h3 className="text-text-primary text-base font-semibold tracking-tight">
                Project Albums
              </h3>
              <span className="text-text-muted font-mono text-[11px] tabular-nums">
                {albums.length} folders · {PHOTO_LIBRARY.length} screens
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((album) => (
                <button
                  key={album.slug}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveView(`album:${album.slug}`);
                  }}
                  className="focus-visible:outline-ring group text-left focus-visible:outline-2"
                >
                  <div className="border-divider bg-surface-muted relative aspect-[16/10] w-full overflow-hidden rounded-xl border shadow-xs">
                    <Image
                      src={album.cover}
                      alt={album.name}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 90vw, 280px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-2 px-0.5">
                    <p className="text-text-primary truncate text-xs font-semibold">
                      {album.shortName}
                    </p>
                    <span className="text-text-muted shrink-0 font-mono text-[10.5px] tabular-nums">
                      {album.count}
                    </span>
                  </div>
                  <p className="text-text-muted truncate px-0.5 text-[11px]">
                    {album.year} · UI &amp; Systems
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : visiblePhotos.length > 0 ? (
          <div className={cn("grid gap-2.5", GRID_COLUMNS_CLASS[gridDensity])}>
            {visiblePhotos.map((photo, idx) => {
              const isSelected = selectedId === photo.id;
              const isFav = favoriteSet.has(photo.id);

              return (
                <div
                  key={photo.id}
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(photo.id);
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    openPhotoInPreview(idx);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openPhotoInPreview(idx);
                    }
                  }}
                  onContextMenu={(e) => handlePhotoContextMenu(photo, idx, e)}
                  aria-label={`${photo.title} — ${photo.projectShortName}`}
                  aria-pressed={isSelected}
                  className={cn(
                    "border-divider bg-surface-muted focus-visible:outline-ring group relative cursor-default overflow-hidden rounded-xl border transition-all focus-visible:outline-2",
                    aspectMode === "square"
                      ? "aspect-square"
                      : "aspect-[16/10]",
                    isSelected &&
                      "ring-os-accent ring-2 ring-offset-2 ring-offset-transparent"
                  )}
                >
                  <Image
                    src={photo.img}
                    alt={photo.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 48vw, 320px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  {/* 1-Click Favorite Heart Toggle (top-right on hover or when favorited) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(photo.id);
                    }}
                    aria-label={
                      isFav
                        ? `Remove ${photo.title} from Favorites`
                        : `Favorite ${photo.title}`
                    }
                    className={cn(
                      "border-glass-highlight bg-canvas/65 focus-visible:outline-ring absolute top-2 right-2 z-10 flex size-7 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all focus-visible:outline-2 active:scale-90",
                      isFav
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                    )}
                  >
                    <Heart
                      className={cn(
                        "size-3.5 transition-colors",
                        isFav
                          ? "fill-os-danger text-os-danger"
                          : "text-white/90"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Quiet Hover Caption Strip */}
                  <div className="bg-canvas/72 pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 px-2.5 py-1.5 opacity-0 backdrop-blur-md transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="macos-desktop-label truncate text-[11px] font-medium">
                      {photo.title}
                    </p>
                    <p className="macos-desktop-label truncate text-[10px] opacity-75">
                      {photo.projectShortName} · {photo.surfaceLabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex h-full min-h-48 flex-col items-center justify-center gap-2 text-center">
            {activeView === "favorites" && !normalizedQuery ? (
              <>
                <Heart
                  className="text-text-muted size-7 opacity-45"
                  aria-hidden="true"
                />
                <p className="text-text-secondary text-sm font-medium">
                  No Favorite Photos Yet
                </p>
                <p className="text-text-muted max-w-xs text-xs">
                  Hover any photo in Library or Albums and click the heart icon
                  to save it here.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView("library")}
                  className="text-os-accent mt-1 text-xs font-medium hover:underline"
                >
                  Browse Library
                </button>
              </>
            ) : (
              <>
                <p className="text-text-secondary text-sm">
                  No photos match &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveView("library");
                  }}
                  className="text-os-accent text-xs font-medium hover:underline"
                >
                  Show all photos
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </WindowFrame>
  );
}
