"use client";

import * as React from "react";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import {
  SKILL_DOMAIN_CARDS,
  type SkillDomainId,
} from "@/features/editorial/data/skills-data";
import { cn } from "@/lib/utils";

export interface SkillsStaircaseProps {
  activeDomain: SkillDomainId | null;
  onSelectDomain: (id: SkillDomainId | null) => void;
}

const STAIRCASE_OFFSETS = [
  "lg:mt-0",
  "lg:mt-10",
  "lg:mt-20",
  "lg:mt-30",
] as const;

/**
 * 4-Column Staggered Staircase Skill Domains Section:
 * - Preserves the cascading 4-card staircase rhythm and photography from Portfolio-26,
 *   elevated into Obsidian Black / Warm Alabaster + Matte Petrol semantic tokens
 * - Clicking any card reveals a whisper-clean, borderless Swiss 3/9 hairline breakdown
 *   beneath the staircase (tools, principles, and matching Case Study link) while subtly
 *   highlighting the matching 3D orbs above
 */
export function SkillsStaircase({
  activeDomain,
  onSelectDomain,
}: SkillsStaircaseProps) {
  const detailRef = useRef<HTMLDivElement>(null);
  const selectedCard =
    SKILL_DOMAIN_CARDS.find((card) => card.id === activeDomain) ?? null;

  const handleCardSelect = (id: SkillDomainId) => {
    const next = activeDomain === id ? null : id;
    onSelectDomain(next);
    if (next !== null) {
      window.setTimeout(() => {
        detailRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 70);
    }
  };

  return (
    <section
      id="skill-domains"
      aria-label="Core skills"
      className="editorial-c-space border-editorial-elevated scroll-mt-24 border-t py-20 sm:py-28"
    >
      {/* Simple, Clear Hierarchical Heading */}
      <div className="mb-14 text-center lg:mb-16">
        <h2 className="text-editorial-text text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Core{" "}
          <em className="font-display text-editorial-accent-bright text-[1.12em] font-normal italic">
            Skills
          </em>
        </h2>
      </div>

      {/* Iconic 4-Column Staggered Staircase Grid */}
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {SKILL_DOMAIN_CARDS.map((card, idx) => {
          const isSelected = activeDomain === card.id;
          return (
            <div
              key={card.id}
              className={cn("relative", STAIRCASE_OFFSETS[idx] ?? "")}
            >
              <button
                type="button"
                onClick={() => handleCardSelect(card.id)}
                aria-expanded={isSelected}
                className={cn(
                  "group border-editorial-elevated bg-editorial-surface focus-visible:outline-ring flex w-full cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition-all duration-300 focus-visible:outline-2",
                  isSelected
                    ? "border-editorial-accent-bright/70 ring-editorial-accent-bright/25 ring-1"
                    : "hover:border-editorial-muted"
                )}
              >
                {/* Curated Local Photography from Portfolio-26 */}
                <div className="relative h-56 w-full shrink-0 overflow-hidden sm:h-60">
                  <Image
                    src={card.imageUrl}
                    alt={card.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="from-editorial-surface/55 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                  />
                  <span className="bg-cta-primary-bg/85 text-cta-primary-fg absolute top-3.5 left-3.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] tabular-nums backdrop-blur-md">
                    {card.index}
                  </span>
                </div>

                {/* Card Copy & Minimal Arrow Indicator */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-editorial-text text-xl font-semibold tracking-[-0.02em] uppercase sm:text-[22px]">
                    {card.title}
                  </h3>
                  <p className="text-editorial-text-600 mt-3 flex-1 text-sm leading-[1.72]">
                    {card.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between pt-2">
                    <span className="text-editorial-text-500 font-mono text-[10.5px] tracking-[0.16em] uppercase">
                      {isSelected ? "Viewing details" : "View details"}
                    </span>
                    <span
                      className={cn(
                        "border-editorial-elevated text-editorial-text inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300",
                        isSelected
                          ? "border-editorial-accent-bright bg-editorial-accent/15 text-editorial-accent-bright rotate-90"
                          : "group-hover:border-editorial-accent-bright group-hover:text-editorial-accent-bright group-hover:translate-x-0.5"
                      )}
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Minimalist Borderless Swiss Hairline Detail Breakdown (Zero Heavy Modal) */}
      <div ref={detailRef} className="scroll-mt-28">
        <AnimatePresence mode="wait">
          {selectedCard ? (
            <m.div
              key={selectedCard.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="border-editorial-elevated mt-16 border-t pt-12 sm:mt-20 sm:pt-14"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Left 3-Col Quiet Domain Marker */}
                <div className="flex items-start justify-between lg:col-span-3 lg:flex-col lg:justify-start lg:gap-4">
                  <div>
                    <span className="text-editorial-accent-bright block font-mono text-[11px] font-medium tracking-[0.22em] uppercase tabular-nums">
                      {selectedCard.index}
                    </span>
                    <h3 className="text-editorial-text mt-2 text-2xl font-semibold tracking-[-0.025em]">
                      {selectedCard.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectDomain(null)}
                    className="text-editorial-text-500 hover:text-editorial-text inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>

                {/* Right 9-Col Tools + Architectural Principles */}
                <div className="space-y-10 lg:col-span-9">
                  {/* Inline Petrol-Slash Core Tools */}
                  <div>
                    <p className="text-editorial-text-500 mb-3 font-mono text-[10.5px] tracking-[0.2em] uppercase">
                      Key Tools
                    </p>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 leading-snug">
                      {selectedCard.tools.map((tool, toolIdx) => (
                        <React.Fragment key={tool}>
                          <span className="text-editorial-text text-[15px] font-medium tracking-[-0.01em]">
                            {tool}
                          </span>
                          {toolIdx < selectedCard.tools.length - 1 ? (
                            <span
                              aria-hidden="true"
                              className="text-editorial-accent-bright/50 font-mono text-xs select-none"
                            >
                              /
                            </span>
                          ) : null}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* 3-Column Segmented Hairline Architectural Principles */}
                  <ol className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
                    {selectedCard.principles.map((principle, pIdx) => (
                      <li
                        key={principle}
                        className="border-editorial-elevated space-y-2.5 border-t pt-5"
                      >
                        <span className="text-editorial-accent-bright block font-mono text-xs tabular-nums">
                          {String(pIdx + 1).padStart(2, "0")}
                        </span>
                        <p className="text-editorial-text-600 text-sm leading-[1.78]">
                          {principle}
                        </p>
                      </li>
                    ))}
                  </ol>

                  {/* Quiet Proof Case Study Link */}
                  <div className="pt-1">
                    <Link
                      href={selectedCard.caseStudyHref}
                      className="group text-editorial-text hover:text-editorial-accent-bright inline-flex items-center gap-2 text-sm font-medium transition-colors"
                    >
                      <span>{selectedCard.caseStudyLabel}</span>
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
