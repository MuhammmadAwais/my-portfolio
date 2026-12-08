"use client";

import * as React from "react";
import Image from "next/image";
import { ExternalLink, FileText } from "lucide-react";
import { WindowFrame, useWindowStore } from "@/features/window-manager";

/**
 * macOS Quick-Look image preview window (`imgfile`), matching Figma screen 04
 * with header external-tab action and responsive canvas framing.
 */
export function ImgFileWindow() {
  const win = useWindowStore((s) => s.windows.imgfile);
  const payload = win.data?.kind === "img" ? win.data : null;

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-3">
      <h2 className="text-text-secondary truncate text-[13px] font-semibold tracking-[-0.005em]">
        {payload?.title ?? win.title}
      </h2>

      {payload?.imageUrl ? (
        <a
          href={payload.imageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border-divider bg-surface/70 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
        >
          <span>Open in New Tab</span>
          <ExternalLink className="size-3" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );

  return (
    <WindowFrame
      id="imgfile"
      headerContent={headerContent}
      bodyClassName="bg-surface-muted/65 flex flex-col items-center justify-center p-4"
    >
      {payload ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5">
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
            <Image
              src={payload.imageUrl}
              alt={payload.title}
              width={960}
              height={600}
              className="border-divider shadow-window max-h-full w-auto rounded-lg border object-contain"
            />
          </div>
          {payload.caption ? (
            <p className="text-text-secondary text-center text-xs">
              {payload.caption}
            </p>
          ) : null}
        </div>
      ) : (
        <p className="text-text-muted text-xs">No preview image selected.</p>
      )}
    </WindowFrame>
  );
}

/**
 * macOS Notes / TLDR reader window (`txtfile`), matching Figma screen 04
 * for reading project summaries, architecture notes, and bio text.
 */
export function TxtFileWindow() {
  const payload = useWindowStore((s) =>
    s.windows.txtfile.data?.kind === "txt" ? s.windows.txtfile.data : null
  );

  return (
    <WindowFrame
      id="txtfile"
      bodyClassName="bg-window-solid/75 p-6 text-text-primary"
    >
      {payload ? (
        <article className="space-y-4">
          <div className="border-divider flex items-start gap-3 border-b pb-3.5">
            {payload.image ? (
              <Image
                src={payload.image}
                alt={payload.title}
                width={44}
                height={44}
                className="border-divider bg-surface-muted size-11 shrink-0 rounded-xl border object-contain p-1.5"
              />
            ) : (
              <div className="border-divider bg-os-accent-soft text-os-accent flex size-9 shrink-0 items-center justify-center rounded-lg border">
                <FileText className="size-4" aria-hidden="true" />
              </div>
            )}

            <div className="min-w-0">
              <h3 className="text-text-primary text-base font-semibold tracking-tight">
                {payload.title}
              </h3>
              {payload.subtitle ? (
                <p className="text-text-secondary mt-0.5 text-xs">
                  {payload.subtitle}
                </p>
              ) : null}
            </div>
          </div>

          <div className="text-text-primary/90 space-y-3 text-sm leading-relaxed">
            {payload.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </article>
      ) : (
        <p className="text-text-muted text-xs">Select a note file to view.</p>
      )}
    </WindowFrame>
  );
}
