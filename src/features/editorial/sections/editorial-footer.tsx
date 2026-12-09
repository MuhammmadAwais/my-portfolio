"use client";

import * as React from "react";
import { useRef } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { useWindowStore } from "@/features/window-manager";

export interface EditorialFooterProps {
  /** Prefix for in-page anchor links (e.g. "/editorial" when rendered on /contact). */
  sectionPrefix?: string;
}

/**
 * Full-bleed Obsidian Dark Footer ported from `nexar-dispatch/Footer.tsx`
 * featuring the massive hollow `AWAIS` wordmark with cursor-tracking macOS
 * System Blue radial glow and a 12-column portfolio navigation grid.
 */
export function EditorialFooter({ sectionPrefix = "" }: EditorialFooterProps) {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const setViewMode = useWindowStore((s) => s.setViewMode);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--x", `${x}%`);
    el.style.setProperty("--y", `${y}%`);
  };

  const anchor = (hash: string) => `${sectionPrefix}${hash}`;

  return (
    <footer className="bg-editorial-bg border-editorial-elevated relative left-1/2 z-20 w-screen -translate-x-1/2 border-t px-6 pt-10 pb-16 md:px-12">
      {/* Massive Outlined Wordmark + Cursor-Tracking Glow */}
      <div
        ref={wordmarkRef}
        onMouseMove={handleMouseMove}
        className="group relative mb-16 flex w-full cursor-default justify-center overflow-hidden md:mb-20"
      >
        <p
          aria-hidden="true"
          className="editorial-wordmark-hollow font-sans text-[24vw] leading-none font-black tracking-tighter uppercase select-none md:text-[22vw]"
        >
          AWAIS
        </p>

        <p
          aria-hidden="true"
          className="editorial-wordmark-glow pointer-events-none absolute inset-0 hidden text-center font-sans text-[24vw] leading-none font-black tracking-tighter uppercase opacity-0 transition-opacity duration-700 select-none group-hover:opacity-100 md:block md:text-[22vw]"
        >
          AWAIS
        </p>
      </div>

      {/* 12-Column Footer Content Grid */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 lg:gap-8">
        {/* Brand & Socials */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left md:col-span-4 lg:col-span-3">
          <Link
            href={anchor("#home")}
            className="mb-6 flex items-center gap-3 opacity-90 transition-opacity hover:opacity-100 md:mb-8"
          >
            <span className="border-os-accent/40 bg-os-accent/15 text-os-accent flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm font-bold">
              MA
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-editorial-text font-sans text-lg font-black tracking-tight uppercase">
                AWAIS
              </span>
              <span className="text-editorial-text-500 font-mono text-[10px] tracking-[0.2em] uppercase">
                PORTFOLIO
              </span>
            </span>
          </Link>

          <div className="text-editorial-text-600 flex gap-5">
            {/* GitHub */}
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-editorial-text transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-editorial-text transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-editorial-text transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* X / Twitter */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="hover:text-editorial-text transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
              </svg>
            </a>

            {/* Direct Email */}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email Awais"
              className="hover:text-editorial-text transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* 3-Column Links Grid */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-8 lg:col-span-9">
          {/* EXPLORE */}
          <div className="flex flex-col gap-4">
            <h4 className="text-editorial-text mb-1 text-xs font-bold tracking-widest uppercase sm:text-sm">
              Explore
            </h4>
            <Link
              href={anchor("#home")}
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Home
            </Link>
            <Link
              href={anchor("#about")}
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              About
            </Link>
            <Link
              href={anchor("#work")}
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Experience
            </Link>
            <Link
              href={anchor("#approach")}
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              My Approach
            </Link>
            <Link
              href="/"
              onClick={() => setViewMode("os")}
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              macOS Mode
            </Link>
          </div>

          {/* RESOURCES */}
          <div className="flex flex-col gap-4">
            <h4 className="text-editorial-text mb-1 text-xs font-bold tracking-widest uppercase sm:text-sm">
              Resources
            </h4>
            <Link
              href="/contact"
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Start a Project
            </Link>
            <Link
              href="/projects/project-alpha"
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Case Studies
            </Link>
            <Link
              href="/privacy"
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <a
              href="/llms.txt"
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              AI Profile (llms.txt)
            </a>
          </div>

          {/* CONTACT */}
          <div className="border-editorial-elevated col-span-2 flex flex-col gap-4 border-t pt-8 sm:col-span-1 sm:border-t-0 sm:pt-0">
            <h4 className="text-editorial-text mb-1 text-xs font-bold tracking-widest uppercase sm:text-sm">
              Contact
            </h4>
            <p className="text-editorial-text-600 text-sm">
              Availability: Remote Worldwide
              <br />
              <span className="text-editorial-text-500">
                Async &amp; Overlap Friendly
              </span>
            </p>
            <p className="text-editorial-text-600 text-sm">
              Timezone: PKT (UTC+5)
              <br />
              <span className="text-editorial-text-500">Pakistan</span>
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-editorial-text-600 hover:text-editorial-text text-sm break-all transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
            <Link
              href="/contact"
              className="text-os-accent hover:text-editorial-text mt-1 inline-flex items-center gap-1 text-sm font-medium transition-colors"
            >
              Open Contact Page &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-editorial-elevated text-editorial-text-500 mx-auto mt-14 flex max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs">
        <p>&copy; 2026 {SITE_CONFIG.name}. All rights reserved.</p>
        <p className="font-mono">
          Built with Next.js 16 &middot; React Three Fiber
        </p>
      </div>
    </footer>
  );
}
