"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ShowreelWidget } from "@/components/ui/showreel-widget";
import { DEMO_PROJECTS } from "@/config/portfolio-data";
import { useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

interface DraggableDesktopIconProps {
  label: string;
  iconSrc: string;
  onOpen: () => void;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

/**
 * Freely draggable macOS desktop file/folder icon that distinguishes
 * drag gestures from click-to-open so dropping an icon never opens it accidentally.
 */
function DraggableDesktopIcon({
  label,
  iconSrc,
  onOpen,
  constraintsRef,
  className,
}: DraggableDesktopIconProps) {
  const draggedRef = useRef(false);

  return (
    <motion.button
      type="button"
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.06}
      dragMomentum={false}
      onDragStart={() => {
        draggedRef.current = true;
      }}
      onDragEnd={() => {
        window.setTimeout(() => {
          draggedRef.current = false;
        }, 60);
      }}
      onClick={() => {
        if (draggedRef.current) return;
        onOpen();
      }}
      whileDrag={{ scale: 1.06, zIndex: 40 }}
      className={cn(
        "hover:bg-surface-elevated/30 focus-visible:outline-ring group flex cursor-grab flex-col items-center gap-1.5 rounded-xl p-2 transition-colors focus-visible:outline-2 active:cursor-grabbing",
        className
      )}
    >
      <Image
        src={iconSrc}
        alt=""
        width={52}
        height={52}
        draggable={false}
        className="pointer-events-none h-auto max-h-13 w-auto max-w-13 object-contain drop-shadow-md transition-transform duration-150 group-hover:scale-105"
      />
      <span className="bg-canvas/45 text-text-primary pointer-events-none max-w-full truncate rounded-md px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
        {label}
      </span>
    </motion.button>
  );
}

/**
 * Full-viewport macOS Desktop workspace: centered editorial hero greeting,
 * freely draggable desktop shortcuts (Resume left, Project folders right),
 * Sonoma Showreel Widget, and Escape-to-close top window handler.
 */
export function DesktopCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const openWindow = useWindowStore((s) => s.openWindow);
  const closeTopWindow = useWindowStore((s) => s.closeTopWindow);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const activeEl = document.activeElement as HTMLElement | null;
      if (activeEl?.closest("[data-control-center]")) return;
      closeTopWindow();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeTopWindow]);

  return (
    <div
      ref={canvasRef}
      className="relative z-10 h-dvh w-dvw overflow-hidden pt-9 pb-20 select-none"
    >
      {/* Centered Desktop Hero Greeting */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p className="text-text-primary/85 text-lg font-light tracking-[-0.015em] sm:text-2xl md:text-[26px]">
          Hey, welcome to my
        </p>
        <h1 className="font-display text-text-primary mt-0.5 text-7xl leading-[0.94] tracking-[-0.02em] italic sm:text-8xl md:text-[106px]">
          portfolio.
        </h1>
        <p className="border-glass-border bg-window/55 text-text-secondary shadow-window mt-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] backdrop-blur-md">
          Muhammad Awais Latif · Senior Frontend &amp; AI Engineer
        </p>
      </div>

      {/* Left Desktop Shortcut: Resume.pdf */}
      <div className="absolute top-20 left-6 hidden flex-col gap-5 md:flex lg:top-24 lg:left-10">
        <DraggableDesktopIcon
          label="Resume.pdf"
          iconSrc="/assets/apps/pdf.png"
          onOpen={() => openWindow("resume")}
          constraintsRef={canvasRef}
          className="w-24"
        />
      </div>

      {/* Right Desktop Shortcuts: Featured Project Folders */}
      <div className="absolute top-20 right-6 hidden flex-col items-end gap-4 md:flex lg:top-24 lg:right-10">
        {DEMO_PROJECTS.slice(0, 3).map((project) => (
          <DraggableDesktopIcon
            key={project.id}
            label={project.shortName}
            iconSrc={project.icon}
            onOpen={() =>
              openWindow(
                "finder",
                { kind: "project", slug: project.slug },
                `${project.shortName} — Finder`
              )
            }
            constraintsRef={canvasRef}
            className="w-28"
          />
        ))}
      </div>

      {/* Sonoma Desktop Floating Showreel Widget */}
      <div className="absolute bottom-24 left-6 hidden md:block lg:left-10">
        <ShowreelWidget variant="desktop" />
      </div>
    </div>
  );
}
