"use client";

import * as React from "react";
import { Suspense, useState } from "react";
import Image from "next/image";
import { OrbitControls } from "@react-three/drei";
import {
  EDITORIAL_WORK_EXPERIENCES,
  type DeveloperAnimationName,
} from "@/features/editorial/data/editorial-data";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/editorial-ui";
import { DeveloperAvatar } from "@/features/editorial/components/developer-avatar";
import { MovingBorderCard } from "@/features/editorial/components/moving-border-card";

export function EditorialExperienceSection() {
  const [animationName, setAnimationName] =
    useState<DeveloperAnimationName>("idle");

  return (
    <section className="editorial-c-space my-20" id="work">
      <div className="text-editorial-text-600 w-full">
        <p className="editorial-head-text">My Work Experience</p>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Left Block — 3D Animated Developer Avatar (unchanged) */}
          <div className="bg-editorial-surface border-editorial-elevated col-span-1 min-h-[420px] rounded-lg border">
            <ViewportCanvas label="3D Developer Avatar">
              <ambientLight intensity={7} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />

              <Suspense fallback={<EditorialCanvasLoader />}>
                <DeveloperAvatar
                  position-y={-3}
                  scale={3}
                  animationName={animationName}
                />
              </Suspense>
            </ViewportCanvas>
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
                      <h3 className="text-editorial-text text-start text-xl font-bold md:text-2xl">
                        {card.name}
                      </h3>
                      <span className="text-editorial-text-500 font-mono text-xs">
                        {card.duration}
                      </span>
                    </div>
                    <p className="text-editorial-accent-bright mt-1 text-start text-xs font-medium tracking-wide uppercase">
                      {card.pos}
                    </p>
                    <p className="text-editorial-text-600 mt-3 text-start text-sm leading-relaxed font-medium md:text-base">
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
