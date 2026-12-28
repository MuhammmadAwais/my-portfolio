"use client";

import * as React from "react";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import { SITE_CONFIG } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export interface EditorialFooterProps {
  /** Prefix for in-page anchor links (e.g. "/" when rendered on /contact or case studies). */
  sectionPrefix?: string;
}

/**
 * Exact vector geometry extracted 1:1 from `public/assets/logos/{black,white}-theme-logo.svg`
 * (tight viewBox `24 52 844 186`) so the massive outlined footer wordmark and its hover
 * spotlight share the exact brand letterforms and degree ring.
 */
const BRAND_WORDMARK_PATHS: readonly string[] = [
  "M584.97 145.15 l0 -84.09 19.14 0 19.14 0 0.10 32.13 c0 17.64 0.05 55.44 0.05 83.94 l0 51.86 -19.24 0.15 -19.19 0.10 0 -84.09z",
  "M644.92 228.90 c-0.19 -0.15 -0.34 -13.04 -0.34 -28.59 l0 -28.26 19.87 0 19.87 0 0.10 9.84 0.15 9.79 21.57 0.15 c11.87 0.10 22.73 0 24.14 -0.15 l2.52 -0.29 -0.10 -13.91 -0.15 -13.91 -26.75 -0.15 -26.80 -0.10 -7.85 -7.61 c-4.36 -4.17 -11.97 -11.63 -16.96 -16.58 l-9.11 -9.01 0 -18.22 0 -18.27 8.38 -7.95 c4.56 -4.36 12.31 -11.73 17.21 -16.28 l8.92 -8.34 45.27 0 45.27 0 0 28.35 0 28.35 -18.66 0 -18.66 0 0 -9.94 0 -9.94 -24.23 0 -24.23 0 0 14.30 0 14.30 27.29 0 27.29 0 15.56 15.65 15.56 15.65 0.34 3.30 c0.19 1.79 0.29 9.11 0.15 16.28 l-0.19 12.99 -12.31 12.55 c-13.86 14.05 -22.88 23.70 -23.70 25.25 l-0.58 1.07 -44.25 0 c-24.33 0 -44.39 -0.15 -44.54 -0.34z",
  "M32.47 228.03 c0 -0.10 0.68 -1.89 1.50 -3.97 0.82 -2.08 3.10 -8.05 5.04 -13.23 1.94 -5.19 6.20 -16.53 9.45 -25.20 3.25 -8.68 6.83 -18.42 8 -21.66 1.16 -3.25 2.37 -6.35 2.67 -6.93 0.53 -0.97 0.78 -0.97 35.19 -0.97 l34.65 0 1.02 2.33 c0.58 1.26 3.93 9.69 7.42 18.76 l6.45 16.48 -29.18 0.24 -29.13 0.24 -5.82 15.51 c-3.25 8.53 -6.16 16.19 -6.54 16.96 l-0.73 1.45 -20.02 0.15 c-10.95 0.05 -19.97 0 -19.97 -0.15z",
  "M164.64 225.51 c-1.70 -3.78 -8 -19.58 -13.67 -34.31 -2.57 -6.64 -6.06 -15.70 -7.75 -20.11 -5.62 -14.44 -18.37 -48.13 -22.05 -58.25 -1.45 -3.97 -2.76 -7.17 -2.96 -7.17 -0.19 0 -1.31 2.67 -2.52 5.96 -1.21 3.25 -4.60 12.46 -7.56 20.40 -2.96 7.95 -5.48 14.59 -5.62 14.73 -0.34 0.39 -39.01 0.44 -39.26 0.10 -0.10 -0.19 1.41 -4.46 3.34 -9.50 4.02 -10.57 6.49 -16.91 13.62 -35.82 10.27 -27.24 14.93 -39.26 15.41 -39.89 0.34 -0.44 5.48 -0.58 22.68 -0.58 l22.25 0 0.48 1.07 c0.24 0.63 2.96 7.56 6.01 15.41 3 7.85 8.19 21.03 11.44 29.32 13.47 34.12 23.36 59.22 27.14 68.82 2.18 5.62 5.48 14.01 7.32 18.66 9.35 23.89 12.89 33.25 12.70 33.59 -0.10 0.19 -9.11 0.34 -19.97 0.34 l-19.77 0 -1.26 -2.76z",
  "M235.15 227.64 c-0.53 -0.63 -4.85 -11.29 -10.27 -25.30 -2.81 -7.32 -8.38 -21.47 -15.27 -39.01 -2.04 -5.19 -5.53 -14.15 -7.75 -19.87 -5.38 -13.91 -17.06 -43.91 -20.79 -53.55 -11.44 -29.13 -11.15 -28.30 -10.32 -28.64 0.34 -0.10 9.74 -0.15 20.89 -0.10 l20.36 0.15 1.31 3.39 c1.41 3.54 12.70 33.15 19 49.92 3.88 10.23 13.18 35.23 19.48 52.34 2.08 5.62 3.93 10.37 4.17 10.61 0.19 0.24 0.58 -0.05 0.87 -0.73 1.07 -2.47 15.94 -41.49 16.48 -43.18 0.34 -1.02 0.78 -1.84 0.97 -1.84 0.19 0 1.21 2.13 2.23 4.75 2.33 5.96 15.36 38.92 17.21 43.57 l1.41 3.49 -6.93 17.59 c-7.46 18.80 -10.23 25.44 -11.05 26.41 -0.78 0.92 -41.24 0.92 -41.97 0z",
  "M323.45 226.72 c-1.41 -2.76 -17.16 -42.50 -17.16 -43.38 0 -0.44 1.31 -4.12 2.86 -8.14 1.60 -3.97 5.96 -15.22 9.74 -24.96 3.78 -9.74 7.08 -18.03 7.32 -18.42 0.44 -0.82 0.29 -1.21 5.04 11.39 3.59 9.55 10.23 26.90 12.02 31.50 0.63 1.60 1.31 2.86 1.55 2.81 0.24 -0.05 1.45 -3.10 2.76 -6.79 1.26 -3.68 3.83 -10.81 5.72 -15.90 7.42 -20.31 20.65 -56.32 24.28 -66.15 2.13 -5.72 5.19 -14.01 6.83 -18.42 1.60 -4.41 3.15 -8.29 3.44 -8.58 0.34 -0.48 4.99 -0.63 20.26 -0.63 11.05 0 19.87 0.19 20.02 0.44 0.15 0.24 -3.97 11.83 -9.21 25.78 -5.19 13.96 -14.93 39.98 -21.62 57.87 -6.64 17.88 -13.86 37.17 -15.99 42.89 -6.83 18.32 -13.81 36.54 -14.73 38.43 l-0.87 1.79 -20.74 0 -20.69 0 -0.82 -1.55z",
  "M395.23 226.96 c0.15 -0.73 2.13 -6.01 4.36 -11.78 6.35 -16.48 15.90 -41.53 20.94 -55.01 l1.45 -3.88 35.28 0 35.23 0 7.17 18.66 7.17 18.66 -29.18 0.15 -29.22 0.10 -3.78 9.60 c-2.08 5.23 -5.14 12.94 -6.79 17.06 l-3 7.51 -20.02 0.15 -19.97 0.10 0.34 -1.31z",
  "M529.29 227.45 c-0.48 -1.02 -7.56 -18.17 -9.94 -24.28 -0.92 -2.33 -4.31 -10.95 -7.56 -19.24 -3.25 -8.24 -6.98 -17.74 -8.24 -21.08 -1.26 -3.34 -4.36 -11.20 -6.79 -17.45 -2.47 -6.25 -6.83 -17.69 -9.74 -25.40 -5.14 -13.67 -5.57 -14.73 -5.96 -14.30 -0.10 0.10 -2.33 5.86 -4.89 12.79 -2.57 6.93 -6.01 16.14 -7.61 20.50 l-2.96 7.85 -5.14 0.10 c-12.60 0.24 -20.69 0.24 -27.33 0 l-7.17 -0.24 0.29 -1.21 c0.15 -0.63 1.79 -4.99 3.59 -9.69 3.25 -8.34 11.58 -30.10 17.59 -45.90 6.25 -16.38 10.71 -27.63 11.15 -28.21 0.73 -0.92 44.64 -0.92 45.36 -0.05 0.53 0.68 23.89 58.64 35.57 88.35 11.20 28.45 30.44 77.74 30.44 78.03 0 0.15 -9.06 0.24 -20.11 0.24 -18.61 0 -20.11 -0.05 -20.55 -0.82z",
  "M299.61 172.20 c-1.70 -3.34 -15.61 -38.97 -21.91 -56.12 -1.70 -4.51 -3.20 -8.43 -3.39 -8.63 -0.44 -0.48 -2.76 5.43 -11.49 28.89 -3.39 8.97 -6.30 16.33 -6.49 16.33 -0.39 0 -4.75 -10.95 -12.07 -30.29 -2.42 -6.40 -5.38 -14.05 -6.54 -17.06 l-2.13 -5.38 1.99 -4.80 c1.07 -2.62 4.60 -11.29 7.85 -19.29 l5.86 -14.54 21.57 0 21.57 0 2.67 6.20 c1.50 3.44 2.91 6.25 3.20 6.25 0.24 0 1.55 -2.57 2.96 -5.72 1.36 -3.20 2.71 -6.06 3.05 -6.40 0.39 -0.44 5.38 -0.58 21.76 -0.58 l21.28 0 0.97 2.33 c2.91 6.79 14.15 35.57 14.15 36.25 0 1.07 -19.48 53.02 -19.87 53.02 -0.48 0 -7.51 -18.08 -17.54 -45.02 -0.24 -0.63 -0.53 -1.07 -0.63 -0.92 -0.24 0.19 -4.17 10.52 -18.71 49.09 -3.73 9.84 -6.88 17.98 -6.98 18.08 -0.10 0.10 -0.58 -0.63 -1.11 -1.70z",
  "M815.76 139.09 c-10.86 -1.50 -20.40 -7.32 -26.36 -16.09 -4.75 -7.03 -6.93 -14.15 -6.83 -22.44 0.15 -14.01 7.32 -26.51 19.43 -33.88 11.92 -7.22 28.59 -6.69 40.23 1.26 7.42 5.09 13.47 13.57 15.56 21.91 3.39 13.33 -0.05 27.43 -8.97 37.08 -2.96 3.20 -9.11 7.56 -13.04 9.26 -6.16 2.62 -13.86 3.78 -20.02 2.91z m8 -31.07 c2.42 -1.16 4.36 -3.44 5.04 -5.96 0.39 -1.41 0.29 -2.18 -0.53 -4.02 -0.53 -1.26 -1.36 -2.71 -1.84 -3.20 -1.21 -1.36 -4.22 -2.76 -5.77 -2.76 -3.63 0.05 -8.14 4.70 -8.14 8.48 0 2.71 2.13 5.82 5.04 7.37 2.62 1.36 3.54 1.41 6.20 0.10z",
];

/**
 * Full-bleed Footer featuring the exact geometric `AWAIS°` brand logo rendered as a
 * monumental vector wireframe with a cursor-tracking radial Petrol glow fill and a
 * 12-column portfolio navigation grid.
 */
export function EditorialFooter({ sectionPrefix = "" }: EditorialFooterProps) {
  const gradientId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const gradientRef = useRef<SVGRadialGradientElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const pendingPointRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const glowActiveRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const [isGlowActive, setIsGlowActive] = useState(false);

  useEffect(() => {
    const invalidateRect = () => {
      rectRef.current = null;
    };
    window.addEventListener("resize", invalidateRect, { passive: true });
    window.addEventListener("scroll", invalidateRect, { passive: true });
    if ("onscrollend" in window) {
      window.addEventListener("scrollend", invalidateRect, { passive: true });
    }
    return () => {
      window.removeEventListener("resize", invalidateRect);
      window.removeEventListener("scroll", invalidateRect);
      if ("onscrollend" in window) {
        window.removeEventListener("scrollend", invalidateRect);
      }
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const flushGlowPoint = () => {
    rafRef.current = null;
    const pt = pendingPointRef.current;
    const svg = svgRef.current;
    const grad = gradientRef.current;
    if (!pt || !svg || !grad) return;
    if (!rectRef.current) {
      rectRef.current = svg.getBoundingClientRect();
    }
    const rect = rectRef.current;
    if (rect.width === 0 || rect.height === 0) return;
    const cx = 24 + ((pt.x - rect.left) / rect.width) * 844;
    const cy = 52 + ((pt.y - rect.top) / rect.height) * 186;
    grad.setAttribute("cx", cx.toFixed(1));
    grad.setAttribute("cy", cy.toFixed(1));
  };

  const activateGlow = (clientX: number, clientY: number) => {
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    pendingPointRef.current = { x: clientX, y: clientY };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushGlowPoint);
    }
    if (!glowActiveRef.current) {
      glowActiveRef.current = true;
      setIsGlowActive(true);
    }
  };

  const scheduleGlowFade = (delayMs: number) => {
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }
    fadeTimerRef.current = window.setTimeout(() => {
      glowActiveRef.current = false;
      setIsGlowActive(false);
      fadeTimerRef.current = null;
    }, delayMs);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    activateGlow(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    rectRef.current = null;
    activateGlow(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    rectRef.current = null;
    const touch = e.touches[0];
    if (touch) activateGlow(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) activateGlow(touch.clientX, touch.clientY);
  };

  const anchor = (hash: string) => `${sectionPrefix}${hash}`;

  return (
    <footer className="bg-editorial-bg editorial-defer-section border-editorial-elevated relative left-1/2 z-20 w-screen -translate-x-1/2 border-t px-6 pt-12 pb-16 md:px-12 md:pt-16">
      {/* Massive Outlined Brand Logo Geometry + Cursor & Touch/Swipe Radial Glow */}
      <div
        onPointerEnter={() => {
          rectRef.current = null;
        }}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={(e) => {
          if (e.pointerType === "touch") scheduleGlowFade(650);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "touch") {
            glowActiveRef.current = false;
            setIsGlowActive(false);
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => scheduleGlowFade(650)}
        onTouchCancel={() => scheduleGlowFade(300)}
        className="editorial-wordmark-stage group relative mx-auto mb-14 flex w-full max-w-[1440px] cursor-default touch-pan-y justify-center overflow-hidden md:mb-20"
      >
        <svg
          ref={svgRef}
          viewBox="24 52 844 186"
          aria-hidden="true"
          className="h-auto w-full select-none"
        >
          <defs>
            <radialGradient
              ref={gradientRef}
              id={gradientId}
              gradientUnits="userSpaceOnUse"
              cx="446"
              cy="145"
              r="240"
            >
              <stop offset="0%" stopColor="var(--wordmark-glow-core)" />
              <stop
                offset="42%"
                stopColor="var(--wordmark-glow-mid)"
                stopOpacity="0.68"
              />
              <stop
                offset="100%"
                stopColor="var(--wordmark-glow-mid)"
                stopOpacity="0"
              />
            </radialGradient>
          </defs>

          {/* Base Hollow Vector Geometry */}
          <g
            className="editorial-wordmark-hollow"
            strokeWidth="1.25"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            {BRAND_WORDMARK_PATHS.map((d, idx) => (
              <path
                key={`outline-${idx}`}
                d={d}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>

          {/* Cursor & Touch/Swipe Radial Glow Fill */}
          <g
            fill={`url(#${gradientId})`}
            fillRule="evenodd"
            className={`pointer-events-none transition-opacity duration-500 ${
              isGlowActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            {BRAND_WORDMARK_PATHS.map((d, idx) => (
              <path key={`glow-${idx}`} d={d} />
            ))}
          </g>
        </svg>
      </div>

      {/* Kinetic Elastic Wave Direct Email Band */}
      <div className="border-editorial-elevated mx-auto mb-14 flex max-w-[1400px] flex-col items-center justify-center border-y pt-12 pb-8 sm:pt-16 sm:pb-10 md:mb-16">
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          aria-label={`Email ${SITE_CONFIG.email}`}
          onClick={() =>
            trackEvent("outbound_link_clicked", {
              target: "email",
              location: "footer_kinetic_email",
            })
          }
          className="text-editorial-text focus-visible:outline-ring inline-flex items-baseline font-sans text-[clamp(1.2rem,4.6vw,3.5rem)] leading-none font-medium tracking-[-0.025em] whitespace-nowrap transition-opacity hover:opacity-95 focus-visible:outline-2"
        >
          {Array.from(SITE_CONFIG.email).map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              aria-hidden="true"
              className="kinetic-email-char"
              style={{ "--char-index": idx } as React.CSSProperties}
            >
              {char}
            </span>
          ))}
        </a>
      </div>

      {/* 12-Column Footer Content Grid */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 lg:gap-8">
        {/* Brand & Socials */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left md:col-span-4 lg:col-span-3">
          <Link
            href={anchor("#home")}
            aria-label="Awais — Home"
            className="mb-6 inline-flex items-center opacity-95 transition-opacity hover:opacity-100 md:mb-8"
          >
            <BrandWordmark size="lg" />
          </Link>

          <div className="text-editorial-text-600 flex gap-5">
            {/* GitHub */}
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              onClick={() =>
                trackEvent("outbound_link_clicked", {
                  target: "github",
                  location: "footer_socials",
                })
              }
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
              href="https://www.linkedin.com/in/awais-latif-05893b381"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              onClick={() =>
                trackEvent("outbound_link_clicked", {
                  target: "linkedin",
                  location: "footer_socials",
                })
              }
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
              href="https://www.instagram.com/awaisbusinessofficial/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              onClick={() =>
                trackEvent("outbound_link_clicked", {
                  target: "instagram",
                  location: "footer_socials",
                })
              }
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

            {/* WhatsApp */}
            <a
              href={SITE_CONFIG.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              onClick={() =>
                trackEvent("outbound_link_clicked", {
                  target: "whatsapp",
                  location: "footer_socials",
                })
              }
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
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
            </a>

            {/* Direct Email */}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email Awais"
              onClick={() =>
                trackEvent("outbound_link_clicked", {
                  target: "email",
                  location: "footer_socials",
                })
              }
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
            <h2 className="text-editorial-text mb-1 text-xs font-bold tracking-widest uppercase sm:text-sm">
              Explore
            </h2>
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
              href="/os"
              onClick={() =>
                trackEvent("mode_switched", {
                  from: "editorial",
                  to: "os",
                  surface: "navbar",
                })
              }
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Awais OS
            </Link>
          </div>

          {/* RESOURCES */}
          <div className="flex flex-col gap-4">
            <h2 className="text-editorial-text mb-1 text-xs font-bold tracking-widest uppercase sm:text-sm">
              Resources
            </h2>
            <Link
              href="/contact"
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Start a Project
            </Link>
            <Link
              href="/projects/integri-ai"
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Case Studies
            </Link>
            <Link
              href="/skills"
              className="text-editorial-text-600 hover:text-editorial-text text-sm transition-colors"
            >
              Skills &amp; Stack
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
            <h2 className="text-editorial-text mb-1 text-xs font-bold tracking-widest uppercase sm:text-sm">
              Contact
            </h2>
            <p className="text-editorial-text-600 text-sm">
              Availability: Remote Worldwide &amp; Pakistan
              <br />
              <span className="text-editorial-text-500">
                Open to Lead Frontend &amp; Full-Stack Roles
              </span>
            </p>
            <p className="text-editorial-text-600 text-sm">
              Timezone: PKT (UTC+5)
              <br />
              <span className="text-editorial-text-500">
                Rawalpindi / Islamabad
              </span>
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              onClick={() =>
                trackEvent("outbound_link_clicked", {
                  target: "email",
                  location: "footer_contact_col",
                })
              }
              className="text-editorial-text-600 hover:text-editorial-text text-sm break-all transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("cta_clicked", {
                  cta: "open_contact_page",
                  location: "footer_contact_col",
                  destination: "/contact",
                })
              }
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
          Built with Next.js &middot; React Three Fiber
        </p>
      </div>
    </footer>
  );
}
