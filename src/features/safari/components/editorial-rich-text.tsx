"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface EditorialRichTextProps {
  text: string;
}

const TOKEN_REGEX = /(\*\*[^*]+\*\*|==[^=]+==|__[^_]+__|\*[^*]+\*)/g;

function ScrollMarkerHighlight({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <span className="relative mx-[1px] inline-block px-1.5 py-[0.5px]">
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="bg-showcase-accent/14 dark:bg-showcase-accent/18 pointer-events-none absolute inset-0 origin-left rounded-[3px]"
      />
      <span className="text-showcase-ink relative z-10 font-medium">
        {children}
      </span>
    </span>
  );
}

/**
 * Lightweight, disciplined editorial rich-text renderer supporting 4 inline styles:
 * - `**text**` -> high-contrast primary ink anchor
 * - `*text*`   -> italic `Instrument Serif` Petrol emphasis
 * - `==text==` -> scroll-triggered left-to-right marker highlight on verified metrics
 * - `__text__` -> tactile dotted-to-solid underline on architectural mechanisms
 */
export function EditorialRichText({ text }: EditorialRichTextProps) {
  const parts = text.split(TOKEN_REGEX);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={idx} className="text-showcase-ink font-medium">
              {part.slice(2, -2)}
            </strong>
          );
        }

        if (part.startsWith("==") && part.endsWith("==") && part.length > 4) {
          return (
            <ScrollMarkerHighlight key={idx}>
              {part.slice(2, -2)}
            </ScrollMarkerHighlight>
          );
        }

        if (part.startsWith("__") && part.endsWith("__") && part.length > 4) {
          return (
            <span key={idx} className="editorial-inline-underline">
              {part.slice(2, -2)}
            </span>
          );
        }

        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return (
            <em
              key={idx}
              className="font-display text-showcase-accent text-[1.13em] font-normal italic"
            >
              {part.slice(1, -1)}
            </em>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
