"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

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
    src: "/assets/projects/integri-ai/app-multichat.webp",
    alt: "",
    top: "10%",
    left: "10%",
    width: 230,
    height: 150,
    delay: "0s",
    mobileVisible: true,
  },
  {
    src: "/assets/projects/ride-with-pals/map-clubs.webp",
    alt: "",
    top: "62%",
    left: "7%",
    width: 215,
    height: 145,
    delay: "2s",
  },
  {
    src: "/assets/projects/zentris/dashboard.webp",
    alt: "",
    top: "15%",
    left: "73%",
    width: 235,
    height: 152,
    delay: "1s",
  },
  {
    src: "/assets/projects/autonexa/hero-valuation.webp",
    alt: "",
    top: "66%",
    left: "75%",
    width: 220,
    height: 148,
    delay: "3s",
    mobileVisible: true,
  },
  {
    src: "/assets/projects/conversion-motion-lab/db10-journey.webp",
    alt: "",
    top: "6%",
    left: "42%",
    width: 200,
    height: 132,
    delay: "1.5s",
  },
  {
    src: "/assets/projects/integri-ai/landing-hero.webp",
    alt: "",
    top: "79%",
    left: "40%",
    width: 245,
    height: 158,
    delay: "0.5s",
  },
];

/**
 * Full-bleed Editorial CTA section featuring ultra-subtle blurred portfolio
 * texture hints behind cohesive silver-ink + signature Petrol `Instrument Serif`
 * typography and a glow-free monochrome CTA button routing to `/contact`.
 */
export function EditorialCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "160px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cta"
      className={cn(
        "bg-editorial-bg editorial-defer-section border-editorial-elevated relative left-1/2 flex min-h-[560px] w-screen -translate-x-1/2 items-center justify-center overflow-hidden border-t py-24 md:h-screen",
        !inView && "[&_*]:[animation-play-state:paused]"
      )}
    >
      {/* Ultra-Subtle Blurred Texture Hint Cards (Zero Legible Distraction) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20 md:opacity-24 dark:opacity-28 dark:md:opacity-32"
      >
        {FLOATING_PORTFOLIO_CARDS.map((card) => (
          <div
            key={card.src}
            className={`animate-editorial-float-slow absolute overflow-hidden rounded-2xl blur-[8px] dark:brightness-75 ${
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

        {/* Radial vignette + atmospheric scrim for effortless foreground focus */}
        <div className="editorial-cta-vignette absolute inset-0 opacity-95" />
        <div className="bg-editorial-bg/45 absolute inset-0" />
      </div>

      {/* Foreground Typography & Cohesive Color Hierarchy */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-center px-6 text-center">
        <h2 className="mb-7 font-sans text-3xl leading-[1.24] font-bold tracking-[-0.03em] sm:text-4xl md:text-5xl md:leading-[1.18] lg:text-[4rem]">
          <span className="editorial-gray-gradient block md:inline">
            Build Your Product Like a
          </span>{" "}
          <span className="border-editorial-accent/40 bg-editorial-accent/10 dark:border-editorial-accent-bright/35 dark:bg-editorial-accent/15 relative my-2.5 inline-block border px-4 py-1 align-middle md:mx-1.5 md:my-0 md:-translate-y-[2px] md:px-6 md:py-1.5">
            {/* Refined Corner Selection Handles */}
            <span className="bg-editorial-accent dark:bg-editorial-accent-bright absolute -top-[2.5px] -left-[2.5px] h-[5px] w-[5px]" />
            <span className="bg-editorial-accent dark:bg-editorial-accent-bright absolute -top-[2.5px] -right-[2.5px] h-[5px] w-[5px]" />
            <span className="bg-editorial-accent dark:bg-editorial-accent-bright absolute -bottom-[2.5px] -left-[2.5px] h-[5px] w-[5px]" />
            <span className="bg-editorial-accent dark:bg-editorial-accent-bright absolute -right-[2.5px] -bottom-[2.5px] h-[5px] w-[5px]" />
            <em className="font-display text-editorial-accent-bright block text-[1.08em] leading-none font-normal tracking-[-0.01em] italic">
              Flagship
            </em>
          </span>
          <span className="editorial-gray-gradient block">Not a Template</span>
        </h2>

        <p className="text-editorial-text-600 mx-auto mb-11 max-w-2xl text-base leading-relaxed md:mb-12 md:text-lg">
          Let&apos;s engineer fast, intentional web interfaces and scalable
          full-stack systems — built with craft from concept to launch.
        </p>

        <Link
          href="/contact"
          onClick={() =>
            trackEvent("cta_clicked", {
              cta: "get_started_today",
              location: "editorial_cta",
              destination: "/contact",
            })
          }
          className="editorial-cta-glow bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover focus-visible:outline-ring group relative inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 sm:w-auto md:px-9 md:py-4 md:text-base"
        >
          <span>Get Started Today</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 md:h-5 md:w-5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
