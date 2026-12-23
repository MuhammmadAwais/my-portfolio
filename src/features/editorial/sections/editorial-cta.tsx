"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface FloatingThumb {
  src: string;
  alt: string;
  top: string;
  left: string;
  width: number;
  height: number;
  delay: string;
  rotate: string;
  mobileVisible?: boolean;
}

const FLOATING_PORTFOLIO_CARDS: readonly FloatingThumb[] = [
  {
    src: "/assets/projects/integri-ai/app-multichat.webp",
    alt: "Integri AI multi-LLM workspace",
    top: "9%",
    left: "6%",
    width: 245,
    height: 154,
    delay: "0s",
    rotate: "-2deg",
    mobileVisible: true,
  },
  {
    src: "/assets/projects/ride-with-pals/map-clubs.webp",
    alt: "Ride With Pals clubs and routes",
    top: "58%",
    left: "5%",
    width: 235,
    height: 148,
    delay: "2s",
    rotate: "2deg",
  },
  {
    src: "/assets/projects/zentris/forge-whiteboard.webp",
    alt: "Zentris spatial whiteboard",
    top: "12%",
    left: "73%",
    width: 255,
    height: 160,
    delay: "1s",
    rotate: "2.5deg",
  },
  {
    src: "/assets/projects/autonexa/hero-valuation.webp",
    alt: "AutoNexa valuation marketplace",
    top: "64%",
    left: "74%",
    width: 240,
    height: 150,
    delay: "3s",
    rotate: "-2deg",
    mobileVisible: true,
  },
  {
    src: "/assets/projects/conversion-motion-lab/db10-journey.webp",
    alt: "DB10 editorial motion showcase",
    top: "4%",
    left: "41%",
    width: 215,
    height: 135,
    delay: "1.5s",
    rotate: "-1deg",
  },
  {
    src: "/assets/projects/integri-ai/landing-hero.webp",
    alt: "Integri AI 3D marketing hero",
    top: "78%",
    left: "39%",
    width: 250,
    height: 156,
    delay: "0.5s",
    rotate: "1.5deg",
  },
];

/**
 * Full-bleed Editorial CTA section harmonized with the app's Instrument Serif +
 * Matte Petrol-Blue + Monochrome Ink palette, featuring soft optical-clarity
 * floating project previews around a center-protected editorial focal stage.
 */
export function EditorialCta() {
  return (
    <section
      id="cta"
      className="bg-editorial-bg border-editorial-elevated relative left-1/2 flex min-h-[600px] w-screen -translate-x-1/2 items-center justify-center overflow-hidden border-t py-28 md:min-h-[88vh]"
    >
      {/* Subtle Architectural Drafting Grid + Whisper Petrol Horizon Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="editorial-hero-grid absolute inset-0 opacity-60" />
        <div className="bg-editorial-accent/14 dark:bg-editorial-accent/20 absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]" />
      </div>

      {/* Floating Optical-Depth Project Cards (Teasy Soft Clarity Around the Periphery) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-45 md:opacity-55"
      >
        {FLOATING_PORTFOLIO_CARDS.map((card) => (
          <div
            key={card.src}
            className={`animate-editorial-float-slow border-editorial-text/12 absolute overflow-hidden rounded-2xl border shadow-2xl blur-[2px] brightness-95 dark:brightness-90 ${
              card.mobileVisible ? "block" : "hidden md:block"
            }`}
            style={{
              top: card.top,
              left: card.left,
              width: card.width,
              height: card.height,
              animationDelay: card.delay,
              rotate: card.rotate,
            }}
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              sizes="280px"
              className="object-cover object-top"
            />
          </div>
        ))}

        {/* Gentle Outer Edge Blend + Soft Center Legibility Halo (Keeps Periphery Cards Visible) */}
        <div className="editorial-cta-vignette absolute inset-0 opacity-65" />
        <div className="editorial-cta-center-scrim absolute inset-0" />
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="text-editorial-accent-bright mb-5 font-mono text-[11px] font-medium tracking-[0.22em] uppercase">
          Available for Select Roles &amp; Product Builds
        </p>

        <h2 className="text-editorial-text mb-7 font-sans text-3xl leading-[1.24] font-semibold tracking-[-0.03em] sm:text-5xl md:text-6xl md:leading-[1.16] lg:text-[4.25rem]">
          Build Your Product Like a{" "}
          <span className="border-editorial-accent-bright/65 bg-editorial-accent/12 dark:bg-editorial-accent/16 relative mx-1.5 inline-block -translate-y-[2px] border px-3.5 py-0.5 align-middle backdrop-blur-md md:px-5 md:py-1">
            {/* Precision Figma Selection Corner Handles */}
            <span className="bg-editorial-accent-bright absolute -top-[3.5px] -left-[3.5px] h-[6px] w-[6px]" />
            <span className="bg-editorial-accent-bright absolute -top-[3.5px] -right-[3.5px] h-[6px] w-[6px]" />
            <span className="bg-editorial-accent-bright absolute -bottom-[3.5px] -left-[3.5px] h-[6px] w-[6px]" />
            <span className="bg-editorial-accent-bright absolute -right-[3.5px] -bottom-[3.5px] h-[6px] w-[6px]" />

            <em className="font-display text-editorial-text text-[1.08em] leading-none font-normal tracking-normal italic">
              Flagship
            </em>

            {/* Subtle Figma Spec Micro-Tag */}
            <span
              aria-hidden="true"
              className="bg-editorial-accent text-editorial-accent-foreground absolute -bottom-5 left-1/2 hidden -translate-x-1/2 rounded px-1.5 py-0.5 font-mono text-[9px] leading-none tracking-wider whitespace-nowrap sm:inline-block"
            >
              60fps · craft
            </span>
          </span>
          <br className="hidden md:block" /> Not a Template
        </h2>

        <p className="text-editorial-text-600 mx-auto mb-10 max-w-2xl text-base leading-relaxed sm:text-lg md:mb-12">
          Let&apos;s engineer fast, intentional web interfaces and scalable
          full-stack systems — built with restraint from architecture to launch.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="group editorial-cta-glow bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover focus-visible:outline-ring inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 sm:text-base"
          >
            <span>Get Started Today</span>
            <span className="classic-arrow-swap" aria-hidden="true">
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            </span>
          </Link>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="border-editorial-elevated bg-editorial-surface/70 text-editorial-text-700 hover:border-editorial-text/30 hover:text-editorial-text focus-visible:outline-ring inline-flex items-center justify-center rounded-full border px-6 py-3.5 text-sm font-medium backdrop-blur-md transition-colors focus-visible:outline-2"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>
    </section>
  );
}
