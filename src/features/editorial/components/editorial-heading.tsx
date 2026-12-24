"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface EditorialHeadingProps {
  lead: string;
  accent: string;
  /** Optional trailing text after the italic serif focal phrase. */
  trail?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  /** Insert a line break before the italic focal phrase (e.g., FAQ left rail). */
  breakBeforeAccent?: boolean;
  className?: string;
}

/**
 * Reusable luxury editorial display heading matching `AboutManifesto`:
 * - Clean geometric sans (`tracking-[-0.03em]`) paired with italic `Instrument Serif`
 *   Matte Petrol focal phrase (`editorial-serif-accent` with tactile hover hairline sweep)
 * - Gentle GPU scroll-reveal entrance respecting `prefers-reduced-motion`
 */
export function EditorialHeading({
  lead,
  accent,
  trail,
  align = "left",
  as = "h2",
  breakBeforeAccent = false,
  className,
}: EditorialHeadingProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const MotionTag = as === "h1" ? motion.h1 : motion.h2;

  return (
    <MotionTag
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "text-editorial-text text-3xl leading-[1.12] font-semibold tracking-[-0.03em] sm:text-5xl",
        align === "center" && "text-center",
        className
      )}
    >
      {lead}
      {breakBeforeAccent ? <br /> : " "}
      <em className="editorial-serif-accent cursor-default">{accent}</em>
      {trail ? ` ${trail}` : null}
    </MotionTag>
  );
}
