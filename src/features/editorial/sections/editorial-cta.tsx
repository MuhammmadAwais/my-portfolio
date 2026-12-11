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
    src: "/assets/placeholders/project-1.png",
    alt: "Featured project preview 1",
    top: "10%",
    left: "12%",
    width: 210,
    height: 150,
    delay: "0s",
    mobileVisible: true,
  },
  {
    src: "/assets/placeholders/gal1.png",
    alt: "Workspace preview",
    top: "60%",
    left: "8%",
    width: 185,
    height: 215,
    delay: "2s",
  },
  {
    src: "/assets/placeholders/project-2.png",
    alt: "Featured project preview 2",
    top: "18%",
    left: "74%",
    width: 225,
    height: 160,
    delay: "1s",
  },
  {
    src: "/assets/placeholders/gal2.png",
    alt: "Engineering preview",
    top: "68%",
    left: "78%",
    width: 195,
    height: 200,
    delay: "3s",
    mobileVisible: true,
  },
  {
    src: "/assets/placeholders/project-3.png",
    alt: "Featured project preview 3",
    top: "5%",
    left: "44%",
    width: 160,
    height: 145,
    delay: "1.5s",
  },
  {
    src: "/assets/placeholders/gal3.png",
    alt: "Design preview",
    top: "82%",
    left: "40%",
    width: 245,
    height: 175,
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
        className="pointer-events-none absolute inset-0 z-0 opacity-30 md:opacity-35"
      >
        {FLOATING_PORTFOLIO_CARDS.map((card) => (
          <div
            key={card.src}
            className={`animate-editorial-float-slow absolute overflow-hidden rounded-2xl shadow-2xl blur-[6px] brightness-75 ${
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
        <h2 className="text-editorial-text mb-8 font-sans text-3xl leading-[1.3] font-black tracking-tight drop-shadow-lg sm:text-4xl md:text-5xl md:leading-[1.2] lg:text-[4rem]">
          Build Your Product Like a{" "}
          <span className="border-editorial-accent-bright/40 bg-editorial-accent/20 relative mx-1 inline-block -translate-y-[2px] border px-3 py-1 align-middle md:px-5 md:py-2">
            {/* Corner Selection Handles */}
            <span className="bg-editorial-text absolute -top-[3px] -left-[3px] h-[5px] w-[5px]" />
            <span className="bg-editorial-text absolute -top-[3px] -right-[3px] h-[5px] w-[5px]" />
            <span className="bg-editorial-text absolute -bottom-[3px] -left-[3px] h-[5px] w-[5px]" />
            <span className="bg-editorial-text absolute -right-[3px] -bottom-[3px] h-[5px] w-[5px]" />
            <span className="text-editorial-text-700 leading-none font-medium">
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
          className="editorial-cta-glow bg-editorial-accent text-editorial-accent-foreground hover:bg-editorial-accent-bright/90 focus-visible:outline-ring group relative inline-flex w-full items-center justify-center gap-3 rounded-2xl px-8 py-4 text-lg font-bold transition-all focus-visible:outline-2 sm:w-auto md:px-10 md:py-5"
        >
          <span>Get Started Today</span>
          <ArrowRight
            className="h-5 w-5 transition-transform group-hover:translate-x-1 md:h-6 md:w-6"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
