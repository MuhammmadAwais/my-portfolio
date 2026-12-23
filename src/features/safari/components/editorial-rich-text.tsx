"use client";

import * as React from "react";

export interface EditorialRichTextProps {
  text: string;
}

const TOKEN_REGEX = /(\*\*[^*]+\*\*|==[^=]+==|__[^_]+__|\*[^*]+\*)/g;

/**
 * Clean, disciplined editorial rich-text renderer supporting 4 inline styles:
 * - `**text**` -> high-contrast primary ink anchor
 * - `==text==` -> crisp tabular primary ink numeral/metric (zero background box)
 * - `*text*`   -> italic `Instrument Serif` Petrol emphasis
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
            <span
              key={idx}
              className="text-showcase-ink font-medium tabular-nums"
            >
              {part.slice(2, -2)}
            </span>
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
