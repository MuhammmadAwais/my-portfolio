"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FloatingThumb {
  src: string;
  alt: string;
  top: string;
  left: string;
  width: number;
  height: number;
  delay: string;
  mobileVisible?: boolean;
}

const FLOATING_PORTFOLIO_CARDS: readonly FloatingThumb[] = [
  {
    src: "/assets/projects/integri-ai/app-multichat-dark.webp",
    alt: "Integri AI multi-LLM workspace",
    top: "10%",
    left: "12%",
    width: 220,
    height: 145,
    delay: "0s",
    mobileVisible: true,
  },
  {
    src: "/assets/projects/ride-with-pals/landing-hero.webp",
    alt: "Ride With Pals carpooling platform",
    top: "60%",
    left: "8%",
    width: 205,
    height: 140,
    delay: "2s",
  },
  {
    src: "/assets/projects/zentris/dashboard-dark.webp",
    alt: "Zentris scheduling workspace",
    top: "18%",
    left: "74%",
    width: 225,
    height: 148,
    delay: "1s",
  },
  {
    src: "/assets/projects/autonexa/hero-search.webp",
    alt: "AutoNexa vehicle marketplace",
    top: "68%",
    left: "76%",
    width: 210,
    height: 142,
    delay: "3s",
    mobileVisible: true,
  },
  {
    src: "/assets/projects/conversion-motion-lab/db10-hero.webp",
    alt: "DB10 editorial motion funnel",
    top: "6%",
    left: "43%",
    width: 195,
    height: 130,
    delay: "1.5s",
  },
  {
    src: "/assets/projects/integri-ai/landing-hero.webp",
    alt: "Integri AI 3D marketing showcase",
    top: "80%",
    left: "40%",
    width: 240,
    height: 155,
    delay: "0.5s",
  },
];

/**
 * Full-bleed Editorial CTA section ported from `nexar-dispatch/Cta.tsx`
 * with floating blurred local portfolio cards, Figma-style corner selection box,
 * and glowing macOS System Blue CTA button routing to `/contact`.
 */
export function EditorialCta() {
  return (
    <section
      id="cta"
      className="bg-editorial-bg border-editorial-elevated relative left-1/2 flex min-h-[540px] w-screen -translate-x-1/2 items-center justify-center overflow-hidden border-t py-24 md:h-screen"
    >
      {/* Floating Blurred Background Portfolio Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20 md:opacity-25 dark:opacity-30 dark:md:opacity-35"
      >
        {FLOATING_PORTFOLIO_CARDS.map((card) => (
          <div
            key={card.src}
            className={`animate-editorial-float-slow absolute overflow-hidden rounded-2xl shadow-lg blur-[5px] dark:shadow-2xl dark:brightness-75 ${
              card.mobileVisible ? "block" : "hidden md:block"
            }`}
            style={{
              top: card.top,
              left: card.left,
              width: card.width,
              height: card.height,
              animationDelay: card.delay,
            }}
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              sizes="260px"
              className="object-cover"
            />
          </div>
        ))}

        {/* Radial vignette + dark scrim for crisp foreground legibility */}
        <div className="editorial-cta-vignette absolute inset-0 opacity-90" />
        <div className="bg-editorial-bg/50 absolute inset-0" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-center px-6 text-center">
        <h2 className="text-editorial-text mb-8 font-sans text-3xl leading-[1.3] font-black tracking-tight sm:text-4xl md:text-5xl md:leading-[1.2] lg:text-[4rem] dark:drop-shadow-lg">
          Build Your Product Like a{" "}
          <span className="border-editorial-accent/45 bg-editorial-accent/10 dark:border-editorial-accent-bright/40 dark:bg-editorial-accent/20 relative mx-1 inline-block -translate-y-[2px] border px-3 py-1 align-middle md:px-5 md:py-2">
            {/* Corner Selection Handles */}
            <span className="bg-editorial-accent dark:bg-editorial-text absolute -top-[3px] -left-[3px] h-[5px] w-[5px]" />
            <span className="bg-editorial-accent dark:bg-editorial-text absolute -top-[3px] -right-[3px] h-[5px] w-[5px]" />
            <span className="bg-editorial-accent dark:bg-editorial-text absolute -bottom-[3px] -left-[3px] h-[5px] w-[5px]" />
            <span className="bg-editorial-accent dark:bg-editorial-text absolute -right-[3px] -bottom-[3px] h-[5px] w-[5px]" />
            <span className="text-editorial-text dark:text-editorial-text-700 leading-none font-medium">
              Flagship
            </span>
          </span>
          <br className="hidden md:block" /> Not a Template
        </h2>

        <p className="text-editorial-text-600 mx-auto mb-12 max-w-3xl text-base leading-relaxed md:mb-14 md:text-xl">
          Let&apos;s engineer fast, intentional web interfaces and scalable
          full-stack systems — built with craft from concept to launch.
        </p>

        <Link
          href="/contact"
          className="editorial-cta-glow bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover focus-visible:outline-ring group relative inline-flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 sm:w-auto md:px-10 md:py-4.5 md:text-lg"
        >
          <span>Get Started Today</span>
          <ArrowRight
            className="h-5 w-5 transition-transform group-hover:translate-x-1"
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
