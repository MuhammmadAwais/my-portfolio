"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import { Images, Search } from "lucide-react";
import { GALLERY_PHOTOS, PHOTOS_SIDEBAR_LINKS } from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

/**
 * macOS Photos Gallery window (`photos`), matching Figma screen 05:
 * frosted category sidebar, search toolbar, and asymmetric 5-column Bento grid
 * with click-to-zoom Quick Look preview.
 */
export function PhotosWindow() {
  const openWindow = useWindowStore((s) => s.openWindow);
  const [activeCategory, setActiveCategory] = useState<string>("library");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const visiblePhotos = GALLERY_PHOTOS.filter((photo) => {
    const matchesCategory =
      activeCategory === "library" || photo.category === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      photo.title.toLowerCase().includes(normalizedQuery) ||
      photo.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-3">
      <div className="text-text-secondary flex items-center gap-2 text-[13px] font-semibold">
        <Images className="size-4" aria-hidden="true" />
        <span>
          {PHOTOS_SIDEBAR_LINKS.find((l) => l.id === activeCategory)?.title ??
            "Photos"}
        </span>
      </div>

      <div className="relative flex items-center" data-no-drag>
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
          className="border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-7 w-36 rounded-lg border pr-2.5 pl-7 text-xs focus-visible:outline-2 sm:w-44"
        />
      </div>
    </div>
  );

  return (
    <WindowFrame
      id="photos"
      headerContent={headerContent}
      bodyClassName="flex flex-col overflow-hidden sm:flex-row"
    >
      <aside
        aria-label="Photo collections"
        className="border-divider bg-sidebar flex shrink-0 gap-2 overflow-x-auto border-b p-3 sm:w-44 sm:flex-col sm:overflow-y-auto sm:border-r sm:border-b-0"
      >
        <p className="text-text-muted mb-1 hidden px-2.5 text-[11px] font-semibold tracking-wider uppercase sm:block">
          Photos
        </p>
        <ul className="flex gap-1 sm:flex-col">
          {PHOTOS_SIDEBAR_LINKS.map((item) => {
            const isSelected = activeCategory === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActiveCategory(item.id)}
                  className={cn(
                    "focus-visible:outline-ring flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2",
                    isSelected
                      ? "bg-os-accent-soft text-os-accent font-medium"
                      : "text-text-secondary hover:bg-surface-elevated/55 hover:text-text-primary"
                  )}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={15}
                    height={15}
                    className="size-3.5 shrink-0 object-contain"
                  />
                  <span className="truncate">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="bg-window-solid/65 flex-1 overflow-y-auto p-4">
        {visiblePhotos.length > 0 ? (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
            {visiblePhotos.map((photo, idx) => {
              const spanClass =
                visiblePhotos.length === 1
                  ? "sm:col-span-5 h-72"
                  : idx === 0
                    ? "sm:col-span-3 h-48"
                    : idx === 1
                      ? "sm:col-span-2 h-48"
                      : idx === 2
                        ? "sm:col-span-2 h-44"
                        : "sm:col-span-3 h-44";

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() =>
                    openWindow(
                      "imgfile",
                      {
                        kind: "img",
                        title: photo.title,
                        imageUrl: photo.img,
                        caption: `Collection · ${photo.category}`,
                      },
                      photo.title
                    )
                  }
                  className={cn(
                    "border-divider bg-surface-muted focus-visible:outline-ring group relative overflow-hidden rounded-xl border text-left focus-visible:outline-2",
                    spanClass
                  )}
                >
                  <Image
                    src={photo.img}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="bg-canvas/70 text-text-primary pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 px-3 py-2 text-xs font-medium opacity-0 backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                    {photo.title}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex h-full min-h-40 flex-col items-center justify-center gap-2 text-center">
            <p className="text-text-secondary text-sm">
              No photos match your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("library");
              }}
              className="text-os-accent text-xs font-medium hover:underline"
            >
              Show all photos
            </button>
          </div>
        )}
      </div>
    </WindowFrame>
  );
}
