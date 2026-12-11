"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Monitor } from "lucide-react";
import { EDITORIAL_NAV_LINKS } from "@/features/editorial/data/editorial-data";

export interface EditorialNavbarProps {
  onSwitchToOs: () => void;
  /** Prefix for hash links when navbar is mounted outside `/editorial` (e.g. `/contact`). */
  sectionPrefix?: string;
}

function NavItems({
  onClick,
  sectionPrefix = "",
}: {
  onClick?: () => void;
  sectionPrefix?: string;
}) {
  return (
    <ul className="relative z-20 flex flex-col items-center gap-4 sm:flex-row md:gap-6">
      {EDITORIAL_NAV_LINKS.map((item) => {
        const resolvedHref = item.href.startsWith("#")
          ? `${sectionPrefix}${item.href}`
          : item.href;

        return (
          <li
            key={item.id}
            className="text-editorial-text-600 hover:text-editorial-text max-sm:hover:bg-editorial-muted py-2 max-sm:w-full max-sm:rounded-md max-sm:px-5"
          >
            {resolvedHref.startsWith("/") ? (
              <Link
                href={resolvedHref}
                className="hover:text-editorial-text text-lg transition-colors md:text-base"
                onClick={onClick}
              >
                {item.name}
              </Link>
            ) : (
              <a
                href={resolvedHref}
                className="hover:text-editorial-text text-lg transition-colors md:text-base"
                onClick={onClick}
              >
                {item.name}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function EditorialNavbar({
  onSwitchToOs,
  sectionPrefix = "",
}: EditorialNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const brandHref = sectionPrefix ? `${sectionPrefix}#home` : "#home";

  return (
    <header className="bg-editorial-overlay fixed top-0 right-0 left-0 z-50 backdrop-blur-md">
      <div className="mx-auto max-w-7xl">
        <div className="editorial-c-space mx-auto flex items-center justify-between py-5">
          {brandHref.startsWith("/") ? (
            <Link
              href={brandHref}
              aria-label="Awais — Home"
              className="inline-flex items-center opacity-90 transition-opacity hover:opacity-100"
            >
              <Image
                src="/assets/logos/black-theme-logo.svg"
                alt="Awais"
                width={108}
                height={34}
                priority
                className="h-7 w-auto object-contain"
              />
            </Link>
          ) : (
            <a
              href={brandHref}
              aria-label="Awais — Home"
              className="inline-flex items-center opacity-90 transition-opacity hover:opacity-100"
            >
              <Image
                src="/assets/logos/black-theme-logo.svg"
                alt="Awais"
                width={108}
                height={34}
                priority
                className="h-7 w-auto object-contain"
              />
            </a>
          )}

          <div className="flex items-center gap-4 sm:gap-6">
            <nav className="hidden sm:flex" aria-label="Editorial navigation">
              <NavItems sectionPrefix={sectionPrefix} />
            </nav>

            <button
              type="button"
              onClick={onSwitchToOs}
              className="border-editorial-muted bg-editorial-elevated text-editorial-text hover:bg-editorial-muted focus-visible:outline-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2"
            >
              <Monitor className="size-3.5" aria-hidden="true" />
              <span className="hidden md:inline">macOS Mode</span>
              <span className="md:hidden">OS Mode</span>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="text-editorial-text-600 hover:text-editorial-text flex focus:outline-none sm:hidden"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <Image
                src={
                  isOpen
                    ? "/editorial/assets/close.svg"
                    : "/editorial/assets/menu.svg"
                }
                alt="toggle menu"
                width={24}
                height={24}
                className="h-6 w-6"
              />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`bg-editorial-surface absolute right-0 left-0 z-20 mx-auto block overflow-hidden backdrop-blur-sm transition-all duration-300 ease-in-out sm:hidden ${
          isOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <nav className="p-5" aria-label="Mobile editorial navigation">
          <NavItems
            sectionPrefix={sectionPrefix}
            onClick={() => setIsOpen(false)}
          />
        </nav>
      </div>
    </header>
  );
}
