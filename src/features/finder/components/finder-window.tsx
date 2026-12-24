"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Copy,
  ExternalLink,
  Eye,
  FolderOpen,
  Info,
  LayoutGrid,
  Search,
  Sparkles,
} from "lucide-react";
import {
  useMacosMenuStore,
  type ContextMenuEntry,
  type MacosInfoPayload,
} from "@/components/ui/macos-context-menu";
import { ABOUT_PROFILE, DEMO_PROJECTS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { FinderPreviewPane } from "@/features/finder/components/finder-preview-pane";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";
import type {
  FinderLocationId,
  PortfolioProject,
  PreviewImageItem,
  ProjectFileItem,
  WindowPayload,
} from "@/types";

type FinderRoute =
  | { type: "location"; id: FinderLocationId }
  | { type: "project"; slug: string }
  | { type: "project-media"; slug: string };

interface SidebarLocationConfig {
  id: FinderLocationId;
  label: string;
  icon: string;
}

const SIDEBAR_FAVORITES: readonly SidebarLocationConfig[] = [
  { id: "work", label: "Work", icon: "/assets/icons/work.svg" },
  { id: "about", label: "About me", icon: "/assets/icons/info.svg" },
  { id: "resume", label: "Resume", icon: "/assets/icons/file.svg" },
  { id: "archive", label: "Archive", icon: "/assets/icons/trash.svg" },
];

const ARCHIVE_IMAGES: readonly PreviewImageItem[] = [
  {
    title: "Concept-01.png",
    imageUrl: "/assets/placeholders/trash-1.png",
    caption: "Archived early exploration",
  },
  {
    title: "Concept-02.png",
    imageUrl: "/assets/placeholders/trash-2.png",
    caption: "Archived early exploration",
  },
];

function getProjectPreviewImages(
  project: PortfolioProject
): readonly PreviewImageItem[] {
  const seen = new Set<string>();
  const items: PreviewImageItem[] = [];

  for (const slide of project.caseStudy.gallerySlides ?? []) {
    if (!slide.image || seen.has(slide.image)) continue;
    seen.add(slide.image);
    items.push({
      title: slide.title,
      imageUrl: slide.image,
      caption: slide.caption,
    });
  }

  if (items.length === 0 && project.posterImage) {
    items.push({
      title: project.name,
      imageUrl: project.posterImage,
      caption: project.tagline,
    });
  }

  return items;
}

function routeFromPayload(data: WindowPayload): FinderRoute {
  if (data?.kind === "project") {
    return { type: "project", slug: data.slug };
  }
  if (data?.kind === "finder-location") {
    return { type: "location", id: data.location };
  }
  return { type: "location", id: "work" };
}

function getRouteLabel(
  route: FinderRoute,
  project: PortfolioProject | null
): string {
  if (route.type === "project-media" && project) {
    return `${project.shortName} — UI & Mockups`;
  }
  if (route.type === "project" && project) {
    return project.shortName;
  }
  if (route.type === "location") {
    const found = SIDEBAR_FAVORITES.find((item) => item.id === route.id);
    if (found) return found.label;
  }
  return "Work";
}

interface FinderFileCard {
  id: string;
  label: string;
  subtitle?: string;
  icon: string;
  thumbnailUrl?: string;
  href?: string;
  isSelected?: boolean;
  onInspect?: () => void;
  onDoubleClick?: () => void;
  onOpen: () => void;
  onQuickLook?: () => void;
  onOpenCaseStudy?: () => void;
  copyUrl?: string;
  info: MacosInfoPayload;
}

/**
 * macOS Finder Portfolio Explorer:
 * frosted sidebar, navigation history, inline search filter, project folders
 * with dedicated `UI & Mockups` image galleries (multi-image Preview.app),
 * unified Safari Case Study routing, genuine `About me` items, and right-click menus.
 */
export function FinderWindow() {
  const router = useRouter();
  const win = useWindowStore((s) => s.windows.finder);
  const openWindow = useWindowStore((s) => s.openWindow);
  const openMenu = useMacosMenuStore((s) => s.openMenu);
  const openInfo = useMacosMenuStore((s) => s.openInfo);

  const [searchQuery, setSearchQuery] = useState("");
  const [viewStyle, setViewStyle] = useState<"grid" | "split">("grid");
  const [previewSlug, setPreviewSlug] = useState<string>(
    DEMO_PROJECTS[0]?.slug ?? ""
  );
  const [navState, setNavState] = useState<{
    baseData: WindowPayload;
    history: FinderRoute[];
    index: number;
  }>(() => ({
    baseData: win.data,
    history: [routeFromPayload(win.data)],
    index: 0,
  }));

  const effectiveNav =
    navState.baseData === win.data
      ? navState
      : {
          baseData: win.data,
          history: [routeFromPayload(win.data)],
          index: 0,
        };

  const currentRoute = effectiveNav.history[effectiveNav.index] ?? {
    type: "location",
    id: "work" as FinderLocationId,
  };

  const canGoBack = effectiveNav.index > 0;
  const canGoForward = effectiveNav.index < effectiveNav.history.length - 1;

  const activeProject =
    currentRoute.type === "project" || currentRoute.type === "project-media"
      ? (DEMO_PROJECTS.find((p) => p.slug === currentRoute.slug) ??
        DEMO_PROJECTS[0] ??
        null)
      : null;

  const inspectedProject =
    activeProject ??
    (currentRoute.type === "location" && currentRoute.id === "work"
      ? (DEMO_PROJECTS.find((p) => p.slug === previewSlug) ??
        DEMO_PROJECTS[0] ??
        null)
      : null);

  // Unified Case Study opening: routes straight into Safari's Case Studies browser
  const openCaseStudyInSafari = (project: PortfolioProject) => {
    openWindow(
      "safari",
      { kind: "project", slug: project.slug },
      "Safari — Case Studies"
    );
  };

  const navigate = (nextRoute: FinderRoute) => {
    const truncated = effectiveNav.history.slice(0, effectiveNav.index + 1);
    const current = truncated[truncated.length - 1];
    if (
      current &&
      current.type === nextRoute.type &&
      ((current.type === "location" &&
        nextRoute.type === "location" &&
        current.id === nextRoute.id) ||
        (current.type === "project" &&
          nextRoute.type === "project" &&
          current.slug === nextRoute.slug) ||
        (current.type === "project-media" &&
          nextRoute.type === "project-media" &&
          current.slug === nextRoute.slug))
    ) {
      return;
    }

    setSearchQuery("");
    setNavState({
      baseData: win.data,
      history: [...truncated, nextRoute],
      index: truncated.length,
    });
  };

  const goBack = () => {
    if (!canGoBack) return;
    setSearchQuery("");
    setNavState({
      ...effectiveNav,
      index: effectiveNav.index - 1,
    });
  };

  const goForward = () => {
    if (!canGoForward) return;
    setSearchQuery("");
    setNavState({
      ...effectiveNav,
      index: effectiveNav.index + 1,
    });
  };

  const openProjectFile = (
    project: PortfolioProject,
    file: ProjectFileItem
  ) => {
    if (file.fileType === "txt") {
      openWindow(
        "txtfile",
        {
          kind: "txt",
          title: `${project.shortName} — ${file.name}`,
          subtitle: project.tagline,
          image: project.icon,
          paragraphs: file.paragraphs ?? [project.caseStudy.summary],
        },
        `${project.shortName} — ${file.name}`
      );
      return;
    }

    if (file.fileType === "img") {
      const items = getProjectPreviewImages(project);
      const matchIdx = items.findIndex((i) => i.imageUrl === file.imageUrl);
      openWindow(
        "imgfile",
        {
          kind: "img",
          title: `${project.shortName} — ${file.name}`,
          imageUrl: file.imageUrl ?? project.posterImage,
          caption: project.tagline,
          items,
          initialIndex: matchIdx >= 0 ? matchIdx : 0,
        },
        `${project.shortName} — ${file.name}`
      );
      return;
    }

    if (file.fileType === "url") {
      window.open(
        file.href ?? project.liveUrl,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    openCaseStudyInSafari(project);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const currentItems: FinderFileCard[] = (() => {
    let cards: FinderFileCard[] = [];

    if (currentRoute.type === "project-media" && activeProject) {
      const mediaItems = getProjectPreviewImages(activeProject);
      const projectUrl = `${SITE_CONFIG.url}/projects/${activeProject.slug}`;

      cards = mediaItems.map((img, idx) => ({
        id: `${activeProject.slug}-media-${idx}`,
        label: img.title,
        subtitle: `Screen ${String(idx + 1).padStart(2, "0")}`,
        icon: "/assets/apps/image.png",
        thumbnailUrl: img.imageUrl,
        onOpen: () =>
          openWindow(
            "imgfile",
            {
              kind: "img",
              title: img.title,
              imageUrl: img.imageUrl,
              caption: img.caption ?? activeProject.tagline,
              items: mediaItems,
              initialIndex: idx,
            },
            `${activeProject.shortName} — Preview`
          ),
        onQuickLook: () =>
          openWindow(
            "imgfile",
            {
              kind: "img",
              title: img.title,
              imageUrl: img.imageUrl,
              caption: img.caption ?? activeProject.tagline,
              items: mediaItems,
              initialIndex: idx,
            },
            `${activeProject.shortName} — Preview`
          ),
        onOpenCaseStudy: () => openCaseStudyInSafari(activeProject),
        copyUrl: projectUrl,
        info: {
          title: img.title,
          kind: "WebP Screen Capture",
          icon: "/assets/apps/image.png",
          subtitle: activeProject.name,
          rows: [
            { label: "Project", value: activeProject.shortName },
            {
              label: "Index",
              value: `${idx + 1} of ${mediaItems.length}`,
            },
            {
              label: "Location",
              value: `Work / ${activeProject.shortName} / UI & Mockups`,
            },
          ],
          summary: img.caption ?? activeProject.tagline,
          primaryAction: {
            label: "Open in Preview",
            onClick: () =>
              openWindow(
                "imgfile",
                {
                  kind: "img",
                  title: img.title,
                  imageUrl: img.imageUrl,
                  caption: img.caption ?? activeProject.tagline,
                  items: mediaItems,
                  initialIndex: idx,
                },
                `${activeProject.shortName} — Preview`
              ),
          },
          copyUrl: projectUrl,
        },
      }));
    } else if (currentRoute.type === "project" && activeProject) {
      const mediaItems = getProjectPreviewImages(activeProject);
      const projectUrl = `${SITE_CONFIG.url}/projects/${activeProject.slug}`;

      // Filter out loose `.webp` files — all project screens live cleanly inside `UI & Mockups`
      const nonImageFiles = activeProject.files.filter(
        (file) => file.fileType !== "img"
      );

      const fileCards: FinderFileCard[] = nonImageFiles.map((file) => {
        const fileSubtitle =
          file.fileType === "url"
            ? "External Link"
            : file.fileType === "txt"
              ? "Notes"
              : "Opens in Safari";
        const fileUrl =
          file.fileType === "url"
            ? (file.href ?? activeProject.liveUrl)
            : `${SITE_CONFIG.url}/projects/${activeProject.slug}/case-study`;

        return {
          id: file.id,
          label: file.name,
          subtitle: fileSubtitle,
          icon: file.icon,
          href:
            file.fileType === "url"
              ? (file.href ?? activeProject.liveUrl)
              : undefined,
          onOpen: () => openProjectFile(activeProject, file),
          onQuickLook: () => openProjectFile(activeProject, file),
          copyUrl: fileUrl,
          info: {
            title: file.name,
            kind: fileSubtitle,
            icon: file.icon,
            subtitle: activeProject.name,
            rows: [
              { label: "Project", value: activeProject.shortName },
              { label: "Year", value: activeProject.year },
              { label: "Location", value: `Work / ${activeProject.shortName}` },
            ],
            summary:
              "paragraphs" in file && file.paragraphs?.[0]
                ? file.paragraphs[0]
                : activeProject.tagline,
            primaryAction: {
              label:
                file.fileType === "url"
                  ? "Open Link"
                  : file.fileType === "txt"
                    ? "Open in TextEdit"
                    : "Open in Safari",
              onClick: () => openProjectFile(activeProject, file),
            },
            copyUrl: fileUrl,
          },
        };
      });

      const uiMockupsFolder: FinderFileCard = {
        id: `${activeProject.slug}-ui-mockups`,
        label: "UI & Mockups",
        subtitle: `${mediaItems.length} ${mediaItems.length === 1 ? "image" : "images"}`,
        icon: "/assets/apps/folder.png",
        onOpen: () =>
          navigate({ type: "project-media", slug: activeProject.slug }),
        onDoubleClick: () =>
          navigate({ type: "project-media", slug: activeProject.slug }),
        onQuickLook: () => {
          const first = mediaItems[0];
          if (!first) return;
          openWindow(
            "imgfile",
            {
              kind: "img",
              title: first.title,
              imageUrl: first.imageUrl,
              caption: first.caption ?? activeProject.tagline,
              items: mediaItems,
              initialIndex: 0,
            },
            `${activeProject.shortName} — Preview`
          );
        },
        onOpenCaseStudy: () => openCaseStudyInSafari(activeProject),
        copyUrl: projectUrl,
        info: {
          title: "UI & Mockups",
          kind: "Image Gallery Folder",
          icon: "/assets/apps/folder.png",
          subtitle: activeProject.name,
          rows: [
            { label: "Project", value: activeProject.shortName },
            { label: "Screens", value: `${mediaItems.length} images` },
            { label: "Location", value: `Work / ${activeProject.shortName}` },
          ],
          summary: `All ${mediaItems.length} interface screens and mockups for ${activeProject.shortName}, browsable together inside macOS Preview.`,
          primaryAction: {
            label: "Open Folder",
            onClick: () =>
              navigate({ type: "project-media", slug: activeProject.slug }),
          },
          copyUrl: projectUrl,
        },
      };

      // Place `UI & Mockups` cleanly right after `TLDR.txt`
      const tldrIdx = fileCards.findIndex((c) =>
        c.label.toLowerCase().includes("tldr")
      );
      if (tldrIdx >= 0) {
        fileCards.splice(tldrIdx + 1, 0, uiMockupsFolder);
      } else {
        fileCards.unshift(uiMockupsFolder);
      }
      cards = fileCards;
    } else if (currentRoute.type === "location") {
      if (currentRoute.id === "work") {
        cards = DEMO_PROJECTS.map((project) => {
          const projectUrl = `${SITE_CONFIG.url}/projects/${project.slug}`;
          const mediaItems = getProjectPreviewImages(project);
          return {
            id: project.id,
            label: project.shortName,
            subtitle: `${project.year} · ${mediaItems.length} screens`,
            icon: project.icon,
            isSelected:
              viewStyle === "split" && inspectedProject?.id === project.id,
            onInspect: () => setPreviewSlug(project.slug),
            onDoubleClick: () =>
              navigate({ type: "project", slug: project.slug }),
            onOpen: () => {
              if (viewStyle === "split") {
                setPreviewSlug(project.slug);
              } else {
                navigate({ type: "project", slug: project.slug });
              }
            },
            onQuickLook: () => {
              const first = mediaItems[0];
              if (!first) return;
              openWindow(
                "imgfile",
                {
                  kind: "img",
                  title: first.title,
                  imageUrl: first.imageUrl,
                  caption: first.caption ?? project.tagline,
                  items: mediaItems,
                  initialIndex: 0,
                },
                `${project.shortName} — Preview`
              );
            },
            onOpenCaseStudy: () => openCaseStudyInSafari(project),
            copyUrl: projectUrl,
            info: {
              title: project.shortName,
              kind: "Project Folder",
              icon: project.icon,
              subtitle: project.name,
              rows: [
                { label: "Year", value: project.year },
                { label: "Role", value: project.role },
                { label: "Screens", value: `${mediaItems.length} images` },
                {
                  label: "Stack",
                  value: project.stack.slice(0, 3).join(", "),
                },
              ],
              summary: project.tagline,
              primaryAction: {
                label: "Open Folder",
                onClick: () =>
                  navigate({ type: "project", slug: project.slug }),
              },
              copyUrl: projectUrl,
            },
          };
        });
      } else if (currentRoute.id === "about") {
        // Genuine-only About me items (removed placeholder Identity.svg & Developer-Pass.glb)
        cards = [
          {
            id: "about-bio",
            label: "Bio.txt",
            subtitle: "Profile Story",
            icon: "/assets/apps/txt.png",
            onOpen: () =>
              openWindow(
                "txtfile",
                {
                  kind: "txt",
                  title: ABOUT_PROFILE.name,
                  subtitle: ABOUT_PROFILE.headline,
                  paragraphs: ABOUT_PROFILE.bio,
                },
                "Bio.txt"
              ),
            info: {
              title: "Bio.txt",
              kind: "Plain Text Document",
              icon: "/assets/apps/txt.png",
              subtitle: ABOUT_PROFILE.role,
              rows: [
                { label: "Author", value: ABOUT_PROFILE.name },
                { label: "Location", value: "Finder / About me" },
              ],
              summary: ABOUT_PROFILE.bio[0],
              primaryAction: {
                label: "Open Bio",
                onClick: () =>
                  openWindow(
                    "txtfile",
                    {
                      kind: "txt",
                      title: ABOUT_PROFILE.name,
                      subtitle: ABOUT_PROFILE.headline,
                      paragraphs: ABOUT_PROFILE.bio,
                    },
                    "Bio.txt"
                  ),
              },
            },
          },
          {
            id: "about-highlights",
            label: "Highlights.txt",
            subtitle: "Core Strengths",
            icon: "/assets/apps/plain.png",
            onOpen: () =>
              openWindow(
                "txtfile",
                {
                  kind: "txt",
                  title: "Engineering Highlights",
                  subtitle: `${ABOUT_PROFILE.role} · ${ABOUT_PROFILE.location}`,
                  paragraphs: ABOUT_PROFILE.highlights,
                },
                "Highlights.txt"
              ),
            info: {
              title: "Highlights.txt",
              kind: "Plain Text Document",
              icon: "/assets/apps/plain.png",
              subtitle: ABOUT_PROFILE.location,
              rows: [
                {
                  label: "Items",
                  value: `${ABOUT_PROFILE.highlights.length} highlights`,
                },
                { label: "Location", value: "Finder / About me" },
              ],
              summary: ABOUT_PROFILE.highlights[0],
              primaryAction: {
                label: "Open Highlights",
                onClick: () =>
                  openWindow(
                    "txtfile",
                    {
                      kind: "txt",
                      title: "Engineering Highlights",
                      subtitle: `${ABOUT_PROFILE.role} · ${ABOUT_PROFILE.location}`,
                      paragraphs: ABOUT_PROFILE.highlights,
                    },
                    "Highlights.txt"
                  ),
              },
            },
          },
          {
            id: "about-resume",
            label: "Resume.pdf",
            subtitle: "Executive CV",
            icon: "/assets/apps/pdf.png",
            onOpen: () => openWindow("resume"),
            copyUrl: SITE_CONFIG.url,
            info: {
              title: "Resume.pdf",
              kind: "Portable Document Format (PDF)",
              icon: "/assets/apps/pdf.png",
              subtitle: ABOUT_PROFILE.role,
              rows: [
                { label: "Author", value: ABOUT_PROFILE.name },
                { label: "Location", value: "Finder / About me" },
              ],
              summary: ABOUT_PROFILE.headline,
              primaryAction: {
                label: "Open Resume",
                onClick: () => openWindow("resume"),
              },
              copyUrl: SITE_CONFIG.url,
            },
          },
        ];
      } else if (currentRoute.id === "resume") {
        cards = [
          {
            id: "resume-pdf",
            label: "Resume.pdf",
            subtitle: "Executive CV",
            icon: "/assets/apps/pdf.png",
            onOpen: () => openWindow("resume"),
            copyUrl: SITE_CONFIG.url,
            info: {
              title: "Resume.pdf",
              kind: "Portable Document Format (PDF)",
              icon: "/assets/apps/pdf.png",
              subtitle: ABOUT_PROFILE.role,
              rows: [
                { label: "Author", value: ABOUT_PROFILE.name },
                { label: "Location", value: "Finder / Resume" },
              ],
              summary: ABOUT_PROFILE.headline,
              primaryAction: {
                label: "Open Resume",
                onClick: () => openWindow("resume"),
              },
              copyUrl: SITE_CONFIG.url,
            },
          },
        ];
      } else if (currentRoute.id === "archive") {
        cards = [
          ...ARCHIVE_IMAGES.map((img, idx) => ({
            id: `archive-${idx + 1}`,
            label: img.title,
            subtitle: "Archived Study",
            icon: "/assets/apps/image.png",
            thumbnailUrl: img.imageUrl,
            onOpen: () =>
              openWindow(
                "imgfile",
                {
                  kind: "img",
                  title: img.title,
                  imageUrl: img.imageUrl,
                  caption: img.caption,
                  items: ARCHIVE_IMAGES,
                  initialIndex: idx,
                },
                img.title
              ),
            onQuickLook: () =>
              openWindow(
                "imgfile",
                {
                  kind: "img",
                  title: img.title,
                  imageUrl: img.imageUrl,
                  caption: img.caption,
                  items: ARCHIVE_IMAGES,
                  initialIndex: idx,
                },
                img.title
              ),
            info: {
              title: img.title,
              kind: "PNG Image",
              icon: "/assets/apps/image.png",
              subtitle: "Archived Study",
              rows: [
                {
                  label: "Item",
                  value: `${idx + 1} of ${ARCHIVE_IMAGES.length}`,
                },
                { label: "Location", value: "Finder / Archive" },
              ],
              primaryAction: {
                label: "Open in Preview",
                onClick: () =>
                  openWindow(
                    "imgfile",
                    {
                      kind: "img",
                      title: img.title,
                      imageUrl: img.imageUrl,
                      caption: img.caption,
                      items: ARCHIVE_IMAGES,
                      initialIndex: idx,
                    },
                    img.title
                  ),
              },
            },
          })),
          {
            id: "archive-readme",
            label: "Archive-Notes.txt",
            subtitle: "Notes",
            icon: "/assets/apps/txt.png",
            onOpen: () =>
              openWindow(
                "txtfile",
                {
                  kind: "txt",
                  title: "Archive-Notes.txt",
                  subtitle: "Retired Explorations",
                  paragraphs: [
                    "This folder stores retired UI explorations, rejected visual studies, and early prototype snapshots.",
                  ],
                },
                "Archive-Notes.txt"
              ),
            info: {
              title: "Archive-Notes.txt",
              kind: "Plain Text Document",
              icon: "/assets/apps/txt.png",
              subtitle: "Retired Explorations",
              rows: [{ label: "Location", value: "Finder / Archive" }],
              primaryAction: {
                label: "Open Notes",
                onClick: () =>
                  openWindow(
                    "txtfile",
                    {
                      kind: "txt",
                      title: "Archive-Notes.txt",
                      subtitle: "Retired Explorations",
                      paragraphs: [
                        "This folder stores retired UI explorations, rejected visual studies, and early prototype snapshots.",
                      ],
                    },
                    "Archive-Notes.txt"
                  ),
              },
            },
          },
        ];
      }
    }

    if (!normalizedQuery) return cards;
    return cards.filter(
      (item) =>
        item.label.toLowerCase().includes(normalizedQuery) ||
        (item.subtitle?.toLowerCase().includes(normalizedQuery) ?? false)
    );
  })();

  const routeTitle = getRouteLabel(currentRoute, activeProject);

  const handleItemContextMenu = (
    item: FinderFileCard,
    e: React.MouseEvent<HTMLElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    const entries: ContextMenuEntry[] = [
      {
        kind: "item",
        id: "open",
        label: item.href ? "Open in New Tab" : "Open",
        shortcut: "⌘O",
        icon: item.href ? (
          <ExternalLink className="size-3.5" />
        ) : (
          <FolderOpen className="size-3.5" />
        ),
        onSelect: () => {
          if (item.onDoubleClick) {
            item.onDoubleClick();
          } else {
            item.onOpen();
          }
        },
      },
    ];

    if (item.onOpenCaseStudy) {
      entries.push({
        kind: "item",
        id: "casestudy",
        label: "Open Case Study in Safari",
        icon: <BookOpen className="size-3.5" />,
        onSelect: item.onOpenCaseStudy,
      });
    }

    if (item.onQuickLook && !item.href) {
      entries.push({
        kind: "item",
        id: "quicklook",
        label: "Quick Look in Preview",
        shortcut: "Space",
        icon: <Eye className="size-3.5" />,
        onSelect: item.onQuickLook,
      });
    }

    entries.push({ kind: "separator", id: "sep-info" });
    entries.push({
      kind: "item",
      id: "info",
      label: "Get Info",
      shortcut: "⌘I",
      icon: <Info className="size-3.5" />,
      onSelect: () => openInfo(item.info),
    });

    if (item.copyUrl) {
      const urlToCopy = item.copyUrl;
      entries.push({
        kind: "item",
        id: "copy-link",
        label: "Copy Link",
        icon: <Copy className="size-3.5" />,
        onSelect: () => void navigator.clipboard.writeText(urlToCopy),
      });
    }

    openMenu(e.clientX, e.clientY, entries);
  };

  const handleWorkspaceContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("[data-finder-item]")) return;

    e.preventDefault();
    e.stopPropagation();

    const entries: ContextMenuEntry[] = [
      {
        kind: "item",
        id: "toggle-view",
        label:
          viewStyle === "grid"
            ? "Switch to Split Preview"
            : "Switch to Icon Grid",
        icon:
          viewStyle === "grid" ? (
            <Columns2 className="size-3.5" />
          ) : (
            <LayoutGrid className="size-3.5" />
          ),
        onSelect: () => setViewStyle((v) => (v === "grid" ? "split" : "grid")),
      },
    ];

    if (currentRoute.type === "project-media" && activeProject) {
      entries.push({
        kind: "item",
        id: "back-project",
        label: `Back to ${activeProject.shortName}`,
        icon: <ArrowLeft className="size-3.5" />,
        onSelect: () => navigate({ type: "project", slug: activeProject.slug }),
      });
    } else if (currentRoute.type === "project") {
      entries.push({
        kind: "item",
        id: "all-work",
        label: "Back to All Work",
        icon: <ArrowLeft className="size-3.5" />,
        onSelect: () => navigate({ type: "location", id: "work" }),
      });
    }

    entries.push({ kind: "separator", id: "sep-ed" });
    entries.push({
      kind: "item",
      id: "portfolio",
      label: "Switch to Portfolio",
      icon: <Sparkles className="size-3.5" />,
      onSelect: () => router.push("/"),
    });

    openMenu(e.clientX, e.clientY, entries);
  };

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex items-center gap-0.5" data-no-drag>
          <button
            type="button"
            onClick={goBack}
            disabled={!canGoBack}
            aria-label="Go back"
            className="text-text-secondary hover:bg-surface-elevated/70 hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goForward}
            disabled={!canGoForward}
            aria-label="Go forward"
            className="text-text-secondary hover:bg-surface-elevated/70 hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        <h2 className="text-text-primary truncate text-[13px] font-semibold tracking-[-0.005em]">
          {routeTitle}
        </h2>
      </div>

      <div className="flex items-center gap-2" data-no-drag>
        <div
          role="group"
          aria-label="Finder view mode"
          className="border-divider bg-surface/65 hidden items-center rounded-lg border p-0.5 md:flex"
        >
          <button
            type="button"
            onClick={() => setViewStyle("grid")}
            aria-label="Icon grid view"
            aria-pressed={viewStyle === "grid"}
            className={cn(
              "focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2",
              viewStyle === "grid"
                ? "bg-surface-elevated text-text-primary shadow-xs"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            <LayoutGrid className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setViewStyle("split")}
            aria-label="Split live preview view"
            aria-pressed={viewStyle === "split"}
            className={cn(
              "focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2",
              viewStyle === "split"
                ? "bg-surface-elevated text-text-primary shadow-xs"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            <Columns2 className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex items-center">
          <Search
            className="text-text-muted pointer-events-none absolute left-2.5 size-3.5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search…"
            aria-label="Filter Finder items"
            className="border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-7 w-32 rounded-lg border pr-2.5 pl-7 text-xs transition-colors focus-visible:outline-2 sm:w-40"
          />
        </div>
      </div>
    </div>
  );

  return (
    <WindowFrame
      id="finder"
      headerContent={headerContent}
      bodyClassName="flex flex-col overflow-hidden sm:flex-row"
    >
      {/* Frosted Left Sidebar */}
      <aside
        aria-label="Finder locations"
        className="border-divider bg-sidebar flex shrink-0 gap-4 overflow-x-auto border-b p-3 sm:w-48 sm:flex-col sm:overflow-y-auto sm:border-r sm:border-b-0"
      >
        <div className="flex shrink-0 items-center gap-1 sm:block">
          <p className="text-text-muted mb-1.5 hidden px-2.5 text-[11px] font-semibold tracking-wider uppercase sm:block">
            Favorites
          </p>
          <ul className="flex gap-1 sm:flex-col">
            {SIDEBAR_FAVORITES.map((loc) => {
              const isSelected =
                currentRoute.type === "location" && currentRoute.id === loc.id;
              return (
                <li key={loc.id}>
                  <button
                    type="button"
                    onClick={() => navigate({ type: "location", id: loc.id })}
                    className={cn(
                      "focus-visible:outline-ring flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2",
                      isSelected
                        ? "bg-os-accent-soft text-os-accent font-medium"
                        : "text-text-secondary hover:bg-surface-elevated/55 hover:text-text-primary"
                    )}
                  >
                    <Image
                      src={loc.icon}
                      alt=""
                      width={15}
                      height={15}
                      className="size-3.5 shrink-0 object-contain"
                    />
                    <span className="truncate">{loc.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hidden sm:block">
          <p className="text-text-muted mb-1.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase">
            Projects
          </p>
          <ul className="space-y-0.5">
            {DEMO_PROJECTS.map((project) => {
              const isSelected =
                (currentRoute.type === "project" ||
                  currentRoute.type === "project-media") &&
                currentRoute.slug === project.slug;
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ type: "project", slug: project.slug })
                    }
                    className={cn(
                      "focus-visible:outline-ring flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2",
                      isSelected
                        ? "bg-surface-elevated text-text-primary font-medium"
                        : "text-text-secondary hover:bg-surface-elevated/55 hover:text-text-primary"
                    )}
                  >
                    <Image
                      src={project.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 shrink-0 object-contain"
                    />
                    <span className="truncate">{project.shortName}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div
        onContextMenu={handleWorkspaceContextMenu}
        className="bg-window-solid/55 flex-1 overflow-y-auto p-5"
      >
        {currentRoute.type === "project" && activeProject ? (
          <div className="border-divider bg-surface-muted/65 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-text-primary truncate text-sm font-semibold">
                  {activeProject.name}
                </h3>
                <span className="border-divider bg-surface text-text-muted rounded-md border px-2 py-0.5 text-[10px] font-medium">
                  {activeProject.year}
                </span>
              </div>
              <p className="text-text-secondary mt-0.5 text-xs">
                {activeProject.tagline}
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate({ type: "location", id: "work" })}
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All Work
            </button>
          </div>
        ) : null}

        {currentRoute.type === "project-media" && activeProject ? (
          <div className="border-divider bg-surface-muted/65 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5">
            <div className="min-w-0">
              <h3 className="text-text-primary truncate text-sm font-semibold">
                {activeProject.shortName} · UI &amp; Mockups
              </h3>
              <p className="text-text-secondary mt-0.5 text-xs">
                Click any screen to open in macOS Preview with ← / → gallery
                browsing.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate({ type: "project", slug: activeProject.slug })
              }
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              {activeProject.shortName}
            </button>
          </div>
        ) : null}

        {currentItems.length > 0 ? (
          <div
            className={cn(
              "grid gap-3",
              currentRoute.type === "project-media"
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
            )}
          >
            {currentItems.map((item) => {
              const cardContent = (
                <>
                  {item.thumbnailUrl ? (
                    <div className="border-divider bg-surface-muted relative aspect-[16/10] w-full overflow-hidden rounded-lg border shadow-xs">
                      <Image
                        src={item.thumbnailUrl}
                        alt={item.label}
                        fill
                        sizes="(max-width: 768px) 44vw, 220px"
                        className="object-cover object-top transition-transform duration-200 group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <div className="relative flex size-16 items-center justify-center">
                      <Image
                        src={item.icon}
                        alt=""
                        width={64}
                        height={64}
                        className="size-14 object-contain drop-shadow-sm transition-transform duration-150 group-hover:scale-105"
                      />
                      {item.href ? (
                        <span className="border-divider bg-surface text-text-secondary absolute -right-1 -bottom-0.5 flex size-5 items-center justify-center rounded-full border shadow-xs">
                          <ExternalLink
                            className="size-2.5"
                            aria-hidden="true"
                          />
                        </span>
                      ) : null}
                    </div>
                  )}
                  <span className="text-text-primary mt-2 line-clamp-2 text-center text-xs font-medium">
                    {item.label}
                  </span>
                  {item.subtitle ? (
                    <span className="text-text-muted mt-0.5 text-center text-[10px]">
                      {item.subtitle}
                    </span>
                  ) : null}
                </>
              );

              if (item.href) {
                return (
                  <a
                    key={item.id}
                    data-finder-item={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onContextMenu={(e) => handleItemContextMenu(item, e)}
                    className="hover:bg-surface-elevated/60 focus-visible:outline-ring group flex flex-col items-center rounded-xl p-3 transition-colors focus-visible:outline-2"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  data-finder-item={item.id}
                  onClick={item.onOpen}
                  onMouseEnter={item.onInspect}
                  onDoubleClick={item.onDoubleClick}
                  onContextMenu={(e) => handleItemContextMenu(item, e)}
                  className={cn(
                    "focus-visible:outline-ring group flex flex-col items-center rounded-xl p-3 transition-colors focus-visible:outline-2 active:scale-97",
                    item.isSelected
                      ? "bg-os-accent-soft ring-os-accent/40 ring-1"
                      : "hover:bg-surface-elevated/60"
                  )}
                >
                  {cardContent}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex h-full min-h-40 flex-col items-center justify-center gap-2 text-center">
            <p className="text-text-secondary text-sm">
              No items match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-os-accent focus-visible:outline-ring text-xs font-medium hover:underline focus-visible:outline-2"
            >
              Clear filter
            </button>
          </div>
        )}
      </div>

      {viewStyle === "split" && inspectedProject ? (
        <FinderPreviewPane
          project={inspectedProject}
          onBrowseFiles={
            currentRoute.type === "location" && currentRoute.id === "work"
              ? () => navigate({ type: "project", slug: inspectedProject.slug })
              : undefined
          }
          onOpenCaseStudy={openCaseStudyInSafari}
        />
      ) : null}
    </WindowFrame>
  );
}
