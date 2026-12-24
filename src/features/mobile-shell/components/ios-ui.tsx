"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/** Filled iOS cellular / Wi-Fi / battery glyphs matching the Figma status bar. */
function CellularIcon() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx="0.8" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
      <rect x="10" y="3" width="3" height="9" rx="0.8" />
      <rect x="15" y="0" width="3" height="12" rx="0.8" />
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
      <path d="M8.5 2.3c2.3 0 4.4.9 6 2.4.1.1.3.1.4 0l1-1c.1-.1.1-.3 0-.4A11.2 11.2 0 0 0 8.5 0C5.6 0 3 1.1 1 2.9c-.1.1-.1.3 0 .4l1 1c.1.1.3.1.4 0a8.7 8.7 0 0 1 6.1-2Z" />
      <path d="M8.5 6c1.3 0 2.5.5 3.5 1.3.1.1.3.1.4 0l1-1c.1-.1.1-.3 0-.4A7.2 7.2 0 0 0 8.5 3.8c-1.8 0-3.5.7-4.9 1.8-.1.1-.1.3 0 .4l1 1c.1.1.3.1.4 0 1-.8 2.2-1.3 3.5-1.3Z" />
      <path d="M8.5 9.5c.5 0 1-.2 1.4-.5.1-.1.1-.3 0-.4L8.7 7.4a.3.3 0 0 0-.4 0L7.1 8.6c-.1.1-.1.3 0 .4.4.3.9.5 1.4.5Z" />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
      <rect
        x="0.5"
        y="0.5"
        width="23"
        height="12"
        rx="3.8"
        stroke="currentColor"
        strokeOpacity="0.4"
      />
      <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
      <path
        d="M25 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2Z"
        fill="currentColor"
        fillOpacity="0.45"
      />
    </svg>
  );
}

export interface IosStatusBarProps {
  time: string;
  className?: string;
  onOpenControlCenter?: () => void;
}

/** 54px iOS status bar with 125×37 Dynamic Island and interactive top-right Control Center trigger. */
export function IosStatusBar({
  time,
  className,
  onOpenControlCenter,
}: IosStatusBarProps) {
  return (
    <header
      className={cn(
        "relative flex h-[54px] shrink-0 items-start justify-between px-7 pt-[18px]",
        className
      )}
    >
      <time className="w-[54px] text-center text-[17px] leading-[22px] font-semibold tracking-[-0.01em] tabular-nums">
        {time}
      </time>

      <div
        aria-hidden="true"
        className="ios-island absolute top-[11px] left-1/2 h-[37px] w-[125px] -translate-x-1/2 rounded-full"
      >
        <span className="bg-os-accent/30 absolute top-1/2 right-[14px] size-[11px] -translate-y-1/2 rounded-full" />
      </div>

      {onOpenControlCenter ? (
        <button
          type="button"
          onClick={onOpenControlCenter}
          aria-label="Open Control Center"
          className="focus-visible:outline-ring -mr-1.5 flex w-[76px] touch-manipulation items-center justify-end gap-[5px] rounded-full px-1.5 py-1 pt-[5px] transition-opacity focus-visible:outline-2 active:opacity-60"
        >
          <CellularIcon />
          <WifiIcon />
          <BatteryIcon />
        </button>
      ) : (
        <div
          className="flex w-[66px] items-center justify-end gap-[5px] pt-[5px]"
          aria-hidden="true"
        >
          <CellularIcon />
          <WifiIcon />
          <BatteryIcon />
        </div>
      )}
    </header>
  );
}

/** iOS home-indicator pill (134×5) used on full-screen pages. */
export function IosHomeIndicator({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-2 flex justify-center",
        className
      )}
    >
      <span className="bg-text-primary h-[5px] w-[134px] rounded-full" />
    </div>
  );
}

export interface IosNavBarProps {
  title: string;
  onBack: () => void;
  backLabel?: string;
  right?: React.ReactNode;
}

/** Collision-proof symmetric 3-column iOS nav bar: never overlaps at any width. */
export function IosNavBar({
  title,
  onBack,
  backLabel = "Back",
  right,
}: IosNavBarProps) {
  return (
    <div className="grid h-11 shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,1fr)] items-center gap-1.5 px-2.5">
      <button
        type="button"
        onClick={onBack}
        className="text-os-accent focus-visible:outline-ring inline-flex max-w-full min-w-0 touch-manipulation items-center justify-self-start rounded-lg px-1 py-1 text-[15px] leading-tight font-normal focus-visible:outline-2 active:opacity-60"
      >
        <ChevronLeft
          className="-ml-1 size-[20px] shrink-0"
          strokeWidth={2.3}
          aria-hidden="true"
        />
        <span className="truncate">{backLabel}</span>
      </button>

      <h2 className="text-text-primary w-full min-w-0 truncate text-center text-[16px] leading-[20px] font-semibold tracking-[-0.01em]">
        {title}
      </h2>

      <div className="text-os-accent flex min-w-0 items-center justify-end justify-self-end text-[15px]">
        {right}
      </div>
    </div>
  );
}

export interface IosTabItem<T extends string> {
  id: T;
  label: string;
  icon: React.ReactNode;
}

export interface IosTabBarProps<T extends string> {
  tabs: readonly IosTabItem<T>[];
  active: T;
  onChange: (id: T) => void;
  activeClassName?: string;
}

/** 83px iOS bottom tab bar (49px bar + 34px home-indicator inset). */
export function IosTabBar<T extends string>({
  tabs,
  active,
  onChange,
  activeClassName = "text-text-primary",
}: IosTabBarProps<T>) {
  return (
    <nav
      aria-label="Tab bar"
      className="border-divider bg-window-solid/90 flex h-[83px] shrink-0 items-start justify-around border-t px-2 pt-2 backdrop-blur-xl"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "focus-visible:outline-ring flex min-w-[72px] touch-manipulation flex-col items-center gap-0.5 rounded-lg px-2 py-0.5 text-[10px] leading-3 font-medium focus-visible:outline-2",
              isActive ? activeClassName : "text-text-muted"
            )}
          >
            <span className="flex size-7 items-center justify-center">
              {tab.icon}
            </span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export interface IosAppIconProps {
  src: string;
  size?: number;
  eager?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** Squircle iOS app icon (corner radius = 22.37% of size, no container chrome). */
export function IosAppIcon({
  src,
  size = 60,
  eager = false,
  className,
  children,
}: IosAppIconProps) {
  return (
    <span
      className={cn("relative block shrink-0 overflow-hidden", className)}
      style={{ width: size, height: size, borderRadius: size * 0.2237 }}
    >
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        loading={eager ? "eager" : "lazy"}
        draggable={false}
        className="pointer-events-none size-full object-cover"
      />
      {children}
    </span>
  );
}
