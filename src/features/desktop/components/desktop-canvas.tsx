"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  animate,
  domMax,
  LazyMotion,
  m,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  BookOpen,
  Copy,
  Eye,
  FolderOpen,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  Moon,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  useMacosMenuStore,
  type ContextMenuEntry,
  type MacosInfoPayload,
} from "@/components/ui/macos-menu-store";
import { ShowreelWidget } from "@/components/ui/showreel-widget";
import {
  ABOUT_PROFILE,
  DEMO_PROJECTS,
  WALLPAPERS,
} from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { APPLE_SPRING, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types";

interface DraggableDesktopIconProps {
  id: string;
  label: string;
  iconSrc: string;
  isSelected: boolean;
  cleanUpTick: number;
  onSelect: () => void;
  onOpen: () => void;
  onContextMenu: (e: React.MouseEvent<HTMLButtonElement>) => void;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

/**
 * Authentic macOS Sequoia desktop file/folder icon:
 * - Zero background pill behind resting label (crisp multi-layer drop shadow)
 * - Single-click selects (subtle frosted glyph frame + System Blue label pill)
 * - Double-click (or Enter) opens; Spacebar Quick Looks
 * - Smooth spring-animated "Clean Up Icons" reset via live MotionValues
 */
function DraggableDesktopIcon({
  id,
  label,
  iconSrc,
  isSelected,
  cleanUpTick,
  onSelect,
  onOpen,
  onContextMenu,
  constraintsRef,
  className,
}: DraggableDesktopIconProps) {
  const prefersReducedMotion = useReducedMotion();
  const draggedRef = useRef(false);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);

  useEffect(() => {
    if (cleanUpTick === 0) return;
    if (prefersReducedMotion) {
      mvX.set(0);
      mvY.set(0);
      return;
    }
    const ctrlX = animate(mvX, 0, APPLE_SPRING);
    const ctrlY = animate(mvY, 0, APPLE_SPRING);
    return () => {
      ctrlX.stop();
      ctrlY.stop();
    };
  }, [cleanUpTick, mvX, mvY, prefersReducedMotion]);

  return (
    <m.button
      type="button"
      data-desktop-icon={id}
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.06}
      dragMomentum={false}
      style={{ x: mvX, y: mvY }}
      onDragStart={() => {
        draggedRef.current = true;
        onSelect();
      }}
      onDragEnd={() => {
        window.setTimeout(() => {
          draggedRef.current = false;
        }, 80);
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (draggedRef.current) return;
        onSelect();
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (draggedRef.current) return;
        onOpen();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelect();
        onContextMenu(e);
      }}
      whileDrag={{ scale: 1.05, zIndex: 40 }}
      aria-pressed={isSelected}
      className={cn(
        "focus-visible:outline-ring group flex cursor-default flex-col items-center gap-1 rounded-lg p-1.5 text-center transition-transform focus-visible:outline-2 active:cursor-grabbing",
        className
      )}
    >
      <span
        className={cn(
          "flex size-[62px] items-center justify-center rounded-[10px] p-1 transition-colors duration-100",
          isSelected ? "macos-desktop-icon-selected" : "macos-desktop-icon-idle"
        )}
      >
        <Image
          src={iconSrc}
          alt=""
          width={54}
          height={54}
          loading="eager"
          draggable={false}
          className="macos-desktop-icon-glyph pointer-events-none h-auto max-h-[52px] w-auto max-w-[52px] object-contain transition-transform duration-150 group-hover:scale-[1.04]"
        />
      </span>

      <span
        className={cn(
          "pointer-events-none line-clamp-2 max-w-full rounded-[4px] px-1.5 py-[1px] text-[11.5px] leading-[1.24] font-medium tracking-[-0.005em] break-words transition-colors duration-100",
          isSelected
            ? "bg-os-accent text-os-accent-foreground"
            : "macos-desktop-label"
        )}
      >
        {label}
      </span>
    </m.button>
  );
}

/**
 * Full-viewport macOS Desktop workspace: centered editorial hero greeting,
 * authentic selectable/draggable desktop icons (Resume left, Project folders right),
 * Liquid-Glass Showreel Widget, full macOS right-click menus, and keyboard shortcuts.
 */
export function DesktopCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const [cleanUpTick, setCleanUpTick] = useState(0);

  const openWindow = useWindowStore((s) => s.openWindow);
  const closeTopWindow = useWindowStore((s) => s.closeTopWindow);
  const toggleMaximize = useWindowStore((s) => s.toggleMaximize);
  const hydrateWindowPrefs = useWindowStore((s) => s.hydrateWindowPrefs);
  const resetWindowLayouts = useWindowStore((s) => s.resetWindowLayouts);
  const activeWindowId = useWindowStore((s) => s.activeWindowId);
  const spotlightOpen = useWindowStore((s) => s.spotlightOpen);
  const showreelOpen = useWindowStore((s) => s.showreelOpen);
  const router = useRouter();
  const wallpaperId = useWindowStore((s) => s.wallpaperId);
  const setWallpaper = useWindowStore((s) => s.setWallpaper);
  const openSpotlight = useWindowStore((s) => s.openSpotlight);

  // Hydrate per-app fullscreen, size, and position preferences after client mount
  useEffect(() => {
    hydrateWindowPrefs();
  }, [hydrateWindowPrefs]);

  const openMenu = useMacosMenuStore((s) => s.openMenu);
  const openInfo = useMacosMenuStore((s) => s.openInfo);

  const { resolvedTheme, setTheme } = useTheme();
  const featuredProjects = DEMO_PROJECTS.slice(0, 3);

  const triggerCleanUp = useCallback(() => {
    setCleanUpTick((t) => t + 1);
  }, []);

  const cycleWallpaper = useCallback(() => {
    const idx = WALLPAPERS.findIndex((w) => w.id === wallpaperId);
    const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length];
    if (next) setWallpaper(next.id);
  }, [wallpaperId, setWallpaper]);

  const openProjectFolder = useCallback(
    (project: PortfolioProject) => {
      openWindow(
        "finder",
        { kind: "project", slug: project.slug },
        `${project.shortName} — Finder`
      );
    },
    [openWindow]
  );

  const openProjectCaseStudy = useCallback(
    (project: PortfolioProject) => {
      openWindow(
        "safari",
        { kind: "project", slug: project.slug },
        "Safari — Case Studies"
      );
    },
    [openWindow]
  );

  const openProjectQuickLook = useCallback(
    (project: PortfolioProject) => {
      const slides = (project.caseStudy.gallerySlides ?? []).map((slide) => ({
        title: slide.title,
        imageUrl: slide.image,
        caption: slide.caption,
      }));
      const items =
        slides.length > 0
          ? slides
          : [
              {
                title: project.name,
                imageUrl: project.posterImage,
                caption: project.tagline,
              },
            ];
      const first = items[0];
      openWindow(
        "imgfile",
        {
          kind: "img",
          title: first?.title ?? `${project.shortName} — Preview`,
          imageUrl: first?.imageUrl ?? project.posterImage,
          caption: first?.caption ?? project.tagline,
          items,
          initialIndex: 0,
        },
        `${project.shortName} — Preview`
      );
    },
    [openWindow]
  );

  const copyText = useCallback((value: string) => {
    void navigator.clipboard.writeText(value);
  }, []);

  // Keyboard shortcuts: Escape closes top window (after context menu / Get Info);
  // Enter opens selected desktop icon; Spacebar Quick Looks selected icon.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;

      const activeEl = document.activeElement as HTMLElement | null;
      const isTyping =
        activeEl?.tagName === "INPUT" ||
        activeEl?.tagName === "TEXTAREA" ||
        activeEl?.isContentEditable;

      if (e.key === "Escape") {
        if (activeEl?.closest("[data-control-center]")) return;
        const menuState = useMacosMenuStore.getState();
        if (menuState.menu || menuState.info) return;
        if (selectedIconId && !activeWindowId) {
          setSelectedIconId(null);
          return;
        }
        // Exit windowed fullscreen first before closing the window (exact macOS behavior)
        const storeState = useWindowStore.getState();
        if (storeState.activeWindowId) {
          const activeWin = storeState.windows[storeState.activeWindowId];
          if (
            activeWin?.isOpen &&
            !activeWin.isMinimized &&
            activeWin.isMaximized
          ) {
            toggleMaximize(activeWin.id);
            return;
          }
        }
        closeTopWindow();
        return;
      }

      if (
        isTyping ||
        !selectedIconId ||
        activeWindowId !== null ||
        spotlightOpen ||
        showreelOpen
      ) {
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (selectedIconId === "resume") {
          openWindow("resume");
          return;
        }
        const project = featuredProjects.find((p) => p.id === selectedIconId);
        if (project) {
          if (e.key === " ") {
            openProjectQuickLook(project);
          } else {
            openProjectFolder(project);
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    selectedIconId,
    activeWindowId,
    spotlightOpen,
    showreelOpen,
    featuredProjects,
    closeTopWindow,
    toggleMaximize,
    openWindow,
    openProjectFolder,
    openProjectQuickLook,
  ]);

  const handleResumeContextMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    const resumeInfo: MacosInfoPayload = {
      title: "Resume.pdf",
      kind: "Portable Document Format (PDF)",
      icon: "/assets/apps/pdf.png",
      subtitle: ABOUT_PROFILE.role,
      rows: [
        { label: "Author", value: ABOUT_PROFILE.name },
        { label: "Location", value: "Desktop" },
        { label: "Base", value: ABOUT_PROFILE.location },
        { label: "Email", value: SITE_CONFIG.email },
      ],
      summary: ABOUT_PROFILE.headline,
      primaryAction: {
        label: "Open Resume",
        onClick: () => openWindow("resume"),
      },
      copyUrl: `${SITE_CONFIG.url}`,
    };

    const items: ContextMenuEntry[] = [
      {
        kind: "item",
        id: "open",
        label: "Open",
        shortcut: "⌘O",
        icon: <FolderOpen className="size-3.5" />,
        onSelect: () => openWindow("resume"),
      },
      {
        kind: "item",
        id: "quicklook",
        label: "Quick Look",
        shortcut: "Space",
        icon: <Eye className="size-3.5" />,
        onSelect: () => openWindow("resume"),
      },
      { kind: "separator", id: "sep-1" },
      {
        kind: "item",
        id: "info",
        label: "Get Info",
        shortcut: "⌘I",
        icon: <Info className="size-3.5" />,
        onSelect: () => openInfo(resumeInfo),
      },
      {
        kind: "item",
        id: "copy-email",
        label: "Copy Contact Email",
        icon: <Copy className="size-3.5" />,
        onSelect: () => copyText(SITE_CONFIG.email),
      },
      { kind: "separator", id: "sep-2" },
      {
        kind: "item",
        id: "cleanup",
        label: "Clean Up Icons",
        icon: <LayoutGrid className="size-3.5" />,
        onSelect: triggerCleanUp,
      },
      {
        kind: "item",
        id: "reset-windows",
        label: "Reset Window Layouts",
        icon: <RotateCcw className="size-3.5" />,
        onSelect: resetWindowLayouts,
      },
    ];

    openMenu(e.clientX, e.clientY, items);
  };

  const handleProjectContextMenu = (
    project: PortfolioProject,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const projectUrl = `${SITE_CONFIG.url}/projects/${project.slug}`;
    const projectInfo: MacosInfoPayload = {
      title: project.shortName,
      kind: "Project Folder",
      icon: project.icon,
      subtitle: project.name,
      rows: [
        { label: "Year", value: project.year },
        { label: "Role", value: project.role },
        { label: "Files", value: `${project.files.length} items` },
        { label: "Core Stack", value: project.stack.slice(0, 3).join(", ") },
      ],
      summary: project.tagline,
      primaryAction: {
        label: "Open in Finder",
        onClick: () => openProjectFolder(project),
      },
      copyUrl: projectUrl,
    };

    const items: ContextMenuEntry[] = [
      {
        kind: "item",
        id: "open",
        label: "Open in Finder",
        shortcut: "⌘O",
        icon: <FolderOpen className="size-3.5" />,
        onSelect: () => openProjectFolder(project),
      },
      {
        kind: "item",
        id: "casestudy",
        label: "Open Case Study",
        icon: <BookOpen className="size-3.5" />,
        onSelect: () => openProjectCaseStudy(project),
      },
      {
        kind: "item",
        id: "quicklook",
        label: "Quick Look Preview",
        shortcut: "Space",
        icon: <Eye className="size-3.5" />,
        onSelect: () => openProjectQuickLook(project),
      },
      { kind: "separator", id: "sep-1" },
      {
        kind: "item",
        id: "info",
        label: "Get Info",
        shortcut: "⌘I",
        icon: <Info className="size-3.5" />,
        onSelect: () => openInfo(projectInfo),
      },
      {
        kind: "item",
        id: "copy-link",
        label: "Copy Project Link",
        icon: <Copy className="size-3.5" />,
        onSelect: () => copyText(projectUrl),
      },
      { kind: "separator", id: "sep-2" },
      {
        kind: "item",
        id: "cleanup",
        label: "Clean Up Icons",
        icon: <LayoutGrid className="size-3.5" />,
        onSelect: triggerCleanUp,
      },
      {
        kind: "item",
        id: "reset-windows",
        label: "Reset Window Layouts",
        icon: <RotateCcw className="size-3.5" />,
        onSelect: resetWindowLayouts,
      },
    ];

    openMenu(e.clientX, e.clientY, items);
  };

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("[data-desktop-icon], [data-showreel-widget]")) {
      return;
    }

    e.preventDefault();
    setSelectedIconId(null);

    const isDark = resolvedTheme !== "light";
    const items: ContextMenuEntry[] = [
      {
        kind: "item",
        id: "cleanup",
        label: "Clean Up Icons",
        icon: <LayoutGrid className="size-3.5" />,
        onSelect: triggerCleanUp,
      },
      {
        kind: "item",
        id: "reset-windows",
        label: "Reset Window Layouts",
        icon: <RotateCcw className="size-3.5" />,
        onSelect: resetWindowLayouts,
      },
      {
        kind: "item",
        id: "next-wallpaper",
        label: "Next Wallpaper",
        icon: <ImageIcon className="size-3.5" />,
        onSelect: cycleWallpaper,
      },
      {
        kind: "item",
        id: "toggle-theme",
        label: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
        icon: isDark ? (
          <Sun className="size-3.5" />
        ) : (
          <Moon className="size-3.5" />
        ),
        onSelect: () => setTheme(isDark ? "light" : "dark"),
      },
      { kind: "separator", id: "sep-1" },
      {
        kind: "item",
        id: "spotlight",
        label: "Spotlight Search",
        shortcut: "⌘K",
        icon: <Search className="size-3.5" />,
        onSelect: openSpotlight,
      },
      {
        kind: "item",
        id: "open-finder",
        label: "Open Portfolio Finder",
        icon: <FolderOpen className="size-3.5" />,
        onSelect: () =>
          openWindow("finder", { kind: "finder-location", location: "work" }),
      },
      { kind: "separator", id: "sep-2" },
      {
        kind: "item",
        id: "portfolio",
        label: "Switch to Portfolio",
        icon: <Sparkles className="size-3.5" />,
        onSelect: () => router.push("/"),
      },
    ];

    openMenu(e.clientX, e.clientY, items);
  };

  return (
    <LazyMotion features={domMax} strict>
      <div
        ref={canvasRef}
        onClick={() => setSelectedIconId(null)}
        onContextMenu={handleDesktopContextMenu}
        className="relative z-10 h-dvh w-dvw overflow-hidden pt-9 pb-20 select-none"
      >
        {/* Centered Desktop Hero Greeting (softly recedes while Spotlight is open) */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-200",
            spotlightOpen ? "opacity-25" : "opacity-100"
          )}
        >
          <p className="macos-desktop-hero-subtitle text-os-accent-foreground/95 text-lg font-light tracking-[-0.015em] drop-shadow-sm sm:text-2xl md:text-[26px]">
            Hey, welcome to my
          </p>
          <h1 className="font-display macos-desktop-hero-title text-os-accent-foreground mt-0.5 text-7xl leading-[0.94] tracking-[-0.02em] italic drop-shadow-md sm:text-8xl md:text-[106px]">
            portfolio.
          </h1>
          <p className="macos-desktop-pill border-glass-highlight bg-foreground/25 dark:bg-window/55 text-os-accent-foreground shadow-window mt-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] backdrop-blur-xl">
            Awais Latif · Lead Frontend Engineer
          </p>
        </div>

        {/* Left Desktop Shortcut: Resume.pdf */}
        <div className="absolute top-16 left-5 hidden flex-col gap-4 md:flex lg:top-20 lg:left-8">
          <DraggableDesktopIcon
            id="resume"
            label="Resume.pdf"
            iconSrc="/assets/apps/pdf.png"
            isSelected={selectedIconId === "resume"}
            cleanUpTick={cleanUpTick}
            onSelect={() => setSelectedIconId("resume")}
            onOpen={() => openWindow("resume")}
            onContextMenu={handleResumeContextMenu}
            constraintsRef={canvasRef}
            className="w-[92px]"
          />
        </div>

        {/* Right Desktop Shortcuts: Featured Project Folders */}
        <div className="absolute top-16 right-5 hidden flex-col items-end gap-3.5 md:flex lg:top-20 lg:right-8">
          {featuredProjects.map((project) => (
            <DraggableDesktopIcon
              key={project.id}
              id={project.id}
              label={project.shortName}
              iconSrc={project.icon}
              isSelected={selectedIconId === project.id}
              cleanUpTick={cleanUpTick}
              onSelect={() => setSelectedIconId(project.id)}
              onOpen={() => openProjectFolder(project)}
              onContextMenu={(e) => handleProjectContextMenu(project, e)}
              constraintsRef={canvasRef}
              className="w-[98px]"
            />
          ))}
        </div>

        {/* Sonoma Desktop Liquid-Glass Showreel Widget */}
        <div
          data-showreel-widget
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-24 left-6 hidden md:block lg:left-9"
        >
          <ShowreelWidget variant="desktop" />
        </div>
      </div>
    </LazyMotion>
  );
}
