"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Cpu, Heart, Images, Layers, Search, Sparkles, X } from "lucide-react";
import { DEMO_PROJECTS } from "@/config/portfolio-data";
import type {
  IosPhotoViewerItem,
  IosPhotoViewerPayload,
} from "@/features/mobile-shell/components/ios-quick-look";
import {
  IosNavBar,
  IosTabBar,
  type IosTabItem,
} from "@/features/mobile-shell/components/ios-ui";
import { useMobileFavoritesStore } from "@/features/mobile-shell/store/use-mobile-favorites-store";
import { cn } from "@/lib/utils";

interface MobilePhotoRecord extends IosPhotoViewerItem {
  projectShortName: string;
  isHighlight: boolean;
  isSystem: boolean;
}

const SYSTEM_KEYWORDS =
  /admin|console|dashboard|multi|stream|whiteboard|elk|proctor|risk|budget|stripe|payout|map|gpx|moderation|seller|trading|telemetry|auth|metric|workflow|schedule/i;

function buildIosPhotoLibrary(): readonly MobilePhotoRecord[] {
  const seen = new Set<string>();
  const list: MobilePhotoRecord[] = [];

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
      list.push({
        id: slide.id,
        title: slide.title,
        imageUrl: slide.image,
        caption: slide.caption,
        tag: slide.tag || surfaceLabel,
        projectSlug: project.slug,
        projectName: project.name,
        projectShortName: project.shortName,
        year: project.year,
        isHighlight: idx < 2,
        isSystem: SYSTEM_KEYWORDS.test(
          `${slide.title} ${slide.tag} ${slide.caption} ${surfaceLabel}`
        ),
      });
    });

    if (project.posterImage && !seen.has(project.posterImage)) {
      seen.add(project.posterImage);
      list.push({
        id: `${project.slug}-poster`,
        title: project.name,
        imageUrl: project.posterImage,
        caption: project.tagline,
        tag: project.shortName,
        projectSlug: project.slug,
        projectName: project.name,
        projectShortName: project.shortName,
        year: project.year,
        isHighlight: true,
        isSystem: true,
      });
    }
  }

  return list;
}

export const IOS_PHOTO_LIBRARY = buildIosPhotoLibrary();

type PhotosTab = "all" | "albums" | "search";
type LibraryFilter = "all" | "highlights" | "systems" | "favorites";

const PHOTOS_TABS: readonly IosTabItem<PhotosTab>[] = [
  {
    id: "all",
    label: "All Photos",
    icon: <Images className="size-6" aria-hidden="true" />,
  },
  {
    id: "albums",
    label: "Albums",
    icon: <Layers className="size-6" aria-hidden="true" />,
  },
  {
    id: "search",
    label: "Search",
    icon: <Search className="size-6" aria-hidden="true" />,
  },
];

const SEARCH_SUGGESTIONS = [
  "Integri",
  "Zentris",
  "Ride",
  "AutoNexa",
  "Admin",
  "3D",
  "Map",
] as const;

export interface IosPhotosViewProps {
  onOpenViewer: (payload: IosPhotoViewerPayload) => void;
  onClose: () => void;
}

/**
 * Full 36-screen native iOS Photos replica:
 * - Library tab with All / Highlights / Systems / Favorites filter pills
 * - Albums tab with smart collections + 5 per-project folders
 * - Live Search tab filtering titles, projects, tags, and captions
 * - Tapping any photo opens the full-screen swipeable IosPhotoViewer
 */
export function IosPhotosView({ onOpenViewer, onClose }: IosPhotosViewProps) {
  const [tab, setTab] = useState<PhotosTab>("all");
  const [filter, setFilter] = useState<LibraryFilter>("all");
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const favoriteIds = useMobileFavoritesStore((s) => s.favoriteIds);
  const hydrateFavorites = useMobileFavoritesStore((s) => s.hydrate);
  const onToggleFavorite = useMobileFavoritesStore((s) => s.toggle);

  useEffect(() => {
    hydrateFavorites();
  }, [hydrateFavorites]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const albums = useMemo(() => {
    const favorites = IOS_PHOTO_LIBRARY.filter((p) => favoriteSet.has(p.id));
    const highlights = IOS_PHOTO_LIBRARY.filter((p) => p.isHighlight);
    const systems = IOS_PHOTO_LIBRARY.filter((p) => p.isSystem);

    const projectAlbums = DEMO_PROJECTS.map((project) => {
      const items = IOS_PHOTO_LIBRARY.filter(
        (p) => p.projectSlug === project.slug
      );
      return {
        id: `proj-${project.slug}`,
        title: project.shortName,
        subtitle: project.year,
        items,
      };
    }).filter((a) => a.items.length > 0);

    return [
      {
        id: "favorites",
        title: "Favorites",
        subtitle: "Synced",
        items: favorites,
      },
      {
        id: "highlights",
        title: "Highlights",
        subtitle: "Key Screens",
        items: highlights,
      },
      {
        id: "systems",
        title: "Systems & Admin",
        subtitle: "Architecture",
        items: systems,
      },
      ...projectAlbums,
    ];
  }, [favoriteSet]);

  const activeAlbum = activeAlbumId
    ? (albums.find((a) => a.id === activeAlbumId) ?? null)
    : null;

  const libraryItems = useMemo(() => {
    switch (filter) {
      case "highlights":
        return IOS_PHOTO_LIBRARY.filter((p) => p.isHighlight);
      case "systems":
        return IOS_PHOTO_LIBRARY.filter((p) => p.isSystem);
      case "favorites":
        return IOS_PHOTO_LIBRARY.filter((p) => favoriteSet.has(p.id));
      default:
        return IOS_PHOTO_LIBRARY;
    }
  }, [filter, favoriteSet]);

  const searchItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return IOS_PHOTO_LIBRARY;
    return IOS_PHOTO_LIBRARY.filter((p) =>
      `${p.title} ${p.projectName ?? ""} ${p.projectShortName} ${p.tag ?? ""} ${p.caption ?? ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [searchQuery]);

  const renderGrid = (items: readonly MobilePhotoRecord[]) => {
    if (items.length === 0) {
      return (
        <div className="py-16 text-center">
          <p className="text-text-secondary text-[14px] font-medium">
            No photos in this collection yet.
          </p>
          <p className="text-text-muted mt-1 text-[12px]">
            Tap the heart icon on any screen to add it to Favorites.
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-3 gap-[2.5px]">
        {items.map((photo, idx) => {
          const isFav = favoriteSet.has(photo.id);
          return (
            <div
              key={photo.id}
              className="bg-surface-muted relative aspect-square overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onOpenViewer({ items, initialIndex: idx })}
                aria-label={`Inspect ${photo.title}`}
                className="focus-visible:outline-ring block size-full focus-visible:outline-2 active:opacity-80"
              >
                <Image
                  src={photo.imageUrl}
                  alt={photo.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 767px) 33vw, 240px"
                  className="object-cover"
                />
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(photo.id)}
                aria-label={
                  isFav
                    ? `Unfavorite ${photo.title}`
                    : `Favorite ${photo.title}`
                }
                aria-pressed={isFav}
                className={cn(
                  "absolute right-1 bottom-1 flex size-6 items-center justify-center rounded-full backdrop-blur-md transition-opacity",
                  isFav
                    ? "bg-foreground/55 opacity-100"
                    : "bg-foreground/35 opacity-75"
                )}
              >
                <Heart
                  className={cn(
                    "size-3.5",
                    isFav
                      ? "fill-os-danger text-os-danger"
                      : "text-os-accent-foreground"
                  )}
                  aria-hidden="true"
                />
              </button>
            </div>
          );
        })}
      </div>
    );
  };

  const navTitle =
    tab === "albums" && activeAlbum
      ? activeAlbum.title
      : tab === "albums"
        ? "Albums"
        : tab === "search"
          ? "Search"
          : "All Photos";

  return (
    <>
      <IosNavBar
        title={navTitle}
        backLabel={tab === "albums" && activeAlbum ? "Albums" : "Home"}
        onBack={
          tab === "albums" && activeAlbum
            ? () => setActiveAlbumId(null)
            : onClose
        }
        right={
          <span className="text-text-muted font-mono text-[12px] tabular-nums">
            {tab === "albums" && activeAlbum
              ? activeAlbum.items.length
              : tab === "search"
                ? searchItems.length
                : libraryItems.length}
          </span>
        }
      />

      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === "all" ? (
          <div className="pb-6">
            {/* Collection Filter Strip */}
            <div className="flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto px-3 py-2.5 [&::-webkit-scrollbar]:hidden">
              {(
                [
                  {
                    id: "all",
                    label: `All (${IOS_PHOTO_LIBRARY.length})`,
                    icon: Images,
                  },
                  { id: "highlights", label: "Highlights", icon: Sparkles },
                  { id: "systems", label: "Systems", icon: Cpu },
                  {
                    id: "favorites",
                    label: `Favorites (${favoriteSet.size})`,
                    icon: Heart,
                  },
                ] as const
              ).map((pill) => {
                const Icon = pill.icon;
                const active = filter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setFilter(pill.id)}
                    aria-pressed={active}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors",
                      active
                        ? "bg-os-accent text-os-accent-foreground"
                        : "bg-surface-muted text-text-secondary"
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>

            {renderGrid(libraryItems)}
          </div>
        ) : null}

        {tab === "albums" ? (
          activeAlbum ? (
            <div className="pb-6">{renderGrid(activeAlbum.items)}</div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 px-4 pt-3 pb-6">
              {albums.map((album) => {
                const cover = album.items[0];
                return (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => setActiveAlbumId(album.id)}
                    className="focus-visible:outline-ring text-left focus-visible:outline-2 active:opacity-80"
                  >
                    <div className="border-divider bg-surface-muted relative aspect-square w-full overflow-hidden rounded-[12px] border">
                      {cover ? (
                        <Image
                          src={cover.imageUrl}
                          alt={album.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 767px) 46vw, 320px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="text-text-muted flex h-full items-center justify-center">
                          <Heart
                            className="size-8 opacity-40"
                            aria-hidden="true"
                          />
                        </div>
                      )}
                    </div>
                    <p className="text-text-primary mt-1.5 truncate text-[14px] font-semibold">
                      {album.title}
                    </p>
                    <p className="text-text-muted text-[12px] tabular-nums">
                      {album.items.length}{" "}
                      {album.items.length === 1 ? "photo" : "photos"} ·{" "}
                      {album.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          )
        ) : null}

        {tab === "search" ? (
          <div className="space-y-3 pt-2 pb-6">
            <div className="px-4">
              <div className="bg-surface-muted flex h-9.5 items-center gap-2 rounded-[11px] px-3">
                <Search
                  className="text-text-muted size-4 shrink-0"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Projects, screens, dashboards…"
                  aria-label="Search photo library"
                  className="text-text-primary placeholder:text-text-muted min-w-0 flex-1 bg-transparent text-[15px] outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear photo search"
                    className="text-text-muted flex size-5 items-center justify-center rounded-full"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {SEARCH_SUGGESTIONS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() =>
                      setSearchQuery((cur) =>
                        cur.toLowerCase() === chip.toLowerCase() ? "" : chip
                      )
                    }
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors",
                      searchQuery.toLowerCase() === chip.toLowerCase()
                        ? "bg-os-accent text-os-accent-foreground"
                        : "bg-surface-muted text-text-secondary"
                    )}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {renderGrid(searchItems)}
          </div>
        ) : null}
      </div>

      <IosTabBar
        tabs={PHOTOS_TABS}
        active={tab}
        onChange={(next) => {
          setTab(next);
          if (next !== "albums") setActiveAlbumId(null);
        }}
        activeClassName="text-os-accent"
      />
    </>
  );
}
