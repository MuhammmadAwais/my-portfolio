"use client";

import * as React from "react";
import { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  EDITORIAL_WORK_EXPERIENCES,
  type DeveloperAnimationName,
} from "@/features/editorial/data/editorial-data";
import { EditorialHeading } from "@/features/editorial/components/editorial-heading";
import { InViewMount } from "@/features/editorial/components/in-view-mount";
import { MovingBorderCard } from "@/features/editorial/components/moving-border-card";

const ExperienceAvatarStage = dynamic(
  () =>
    import("@/features/editorial/components/experience-avatar-stage").then(
      (mod) => mod.ExperienceAvatarStage
    ),
  { ssr: false }
);

const emptySubscribe = () => () => {};

export function EditorialExperienceSection() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  const [animationName, setAnimationName] =
    useState<DeveloperAnimationName>("idle");

  return (
    <section
      className="editorial-c-space editorial-defer-section my-20"
      id="work"
    >
      <div className="text-editorial-text-600 w-full">
        <EditorialHeading lead="Work" accent="Experience" />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Left Block — 3D Animated Developer Avatar with Adaptive Studio Lighting */}
          <div className="bg-editorial-stage border-editorial-elevated col-span-1 min-h-[420px] rounded-2xl border">
            <InViewMount>
              <ExperienceAvatarStage
                isLight={isLight}
                animationName={animationName}
              />
            </InViewMount>
          </div>

          {/* Right Block — 2 Moving-Border Experience Cards (Freelance & Lead Developer) */}
          <div className="col-span-1 flex flex-col justify-center gap-5 lg:col-span-2">
            {EDITORIAL_WORK_EXPERIENCES.map((card) => (
              <MovingBorderCard
                key={card.id}
                duration={card.borderDurationMs}
                onClick={() => setAnimationName(card.animation)}
                onPointerEnter={() => setAnimationName(card.animation)}
                onPointerLeave={() => setAnimationName("idle")}
                onFocus={() => setAnimationName(card.animation)}
                onBlur={() => setAnimationName("idle")}
                containerClassName="flex-1"
              >
                <div className="flex w-full flex-col gap-4 p-5 py-7 sm:flex-row sm:items-center lg:p-10">
                  <div className="relative h-16 w-16 shrink-0 md:h-20 md:w-20 lg:h-28 lg:w-28">
                    <Image
                      src={card.icon}
                      alt={card.name}
                      fill
                      sizes="(max-width: 768px) 64px, 112px"
                      className="object-contain"
                    />
                  </div>

                  <div className="sm:ms-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-editorial-text text-start text-xl font-semibold tracking-[-0.02em] md:text-2xl">
                        {card.name}
                      </h3>
                      <span className="text-editorial-text-500 font-mono text-xs tracking-wide tabular-nums">
                        {card.duration}
                      </span>
                    </div>
                    <p className="text-editorial-accent-bright mt-1.5 text-start font-mono text-[11px] font-medium tracking-[0.16em] uppercase">
                      {card.pos}
                    </p>
                    <p className="text-editorial-text-600 mt-3 text-start text-[15px] leading-[1.76] font-normal">
                      {card.title}
                    </p>
                  </div>
                </div>
              </MovingBorderCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
