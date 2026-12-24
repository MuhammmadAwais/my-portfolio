"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Box, ExternalLink, FileText } from "lucide-react";
import {
  Scene3DBoundary,
  Scene3DSkeleton,
} from "@/components/ui/scene-3d-boundary";
import { ABOUT_PROFILE } from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";

const DynamicModelQuickLookScene = dynamic(
  () =>
    import("@/components/ui/model-quick-look-scene").then(
      (m) => m.ModelQuickLookScene
    ),
  {
    ssr: false,
    loading: () => <Scene3DSkeleton className="h-full w-full rounded-xl" />,
  }
);

function StaticGlbFallback({ title }: { title: string }) {
  return (
    <div className="border-divider bg-surface flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border p-6 text-center">
      <div className="border-glass-highlight bg-os-accent-soft text-os-accent flex size-14 items-center justify-center rounded-2xl border">
        <Box className="size-7" aria-hidden="true" />
      </div>
      <div>
        <p className="text-text-primary text-xs font-semibold">{title}</p>
        <p className="text-text-muted mt-0.5 text-[11px]">
          {ABOUT_PROFILE.name} · {ABOUT_PROFILE.role}
        </p>
      </div>
    </div>
  );
}

/**
 * macOS Quick-Look preview window (`imgfile`), matching Figma screen 04
 * for images and dynamically loaded 3D `.glb` / procedural developer models.
 */
export function ImgFileWindow() {
  const win = useWindowStore((s) => s.windows.imgfile);
  const isFocused = useWindowStore((s) => s.activeWindowId === "imgfile");
  const imgPayload = win.data?.kind === "img" ? win.data : null;
  const glbPayload = win.data?.kind === "glb" ? win.data : null;

  const headerTitle = imgPayload?.title ?? glbPayload?.title ?? win.title;

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-3">
      <h2 className="text-text-secondary truncate text-[13px] font-semibold tracking-[-0.005em]">
        {headerTitle}
      </h2>

      {imgPayload?.imageUrl ? (
        <a
          href={imgPayload.imageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border-divider bg-surface/70 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
        >
          <span>Open in New Tab</span>
          <ExternalLink className="size-3" aria-hidden="true" />
        </a>
      ) : glbPayload ? (
        <span className="border-divider bg-surface/70 text-os-accent rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-medium">
          3D Quick Look
        </span>
      ) : null}
    </div>
  );

  return (
    <WindowFrame
      id="imgfile"
      headerContent={headerContent}
      bodyClassName="bg-surface-muted/65 flex flex-col items-center justify-center p-4"
    >
      {glbPayload ? (
        <div className="flex h-full w-full flex-col gap-2.5">
          <div className="border-divider bg-surface relative min-h-0 w-full flex-1 overflow-hidden rounded-xl border">
            <Scene3DBoundary
              sceneId="quicklook-glb"
              active={win.isOpen && !win.isMinimized}
              title={glbPayload.title}
              fallback={<StaticGlbFallback title={glbPayload.title} />}
            >
              <DynamicModelQuickLookScene
                modelUrl={glbPayload.modelUrl}
                isPaused={!isFocused}
              />
            </Scene3DBoundary>
          </div>
          {glbPayload.caption ? (
            <p className="text-text-secondary text-center text-xs">
              {glbPayload.caption}
            </p>
          ) : null}
        </div>
      ) : imgPayload ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5">
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
            <Image
              src={imgPayload.imageUrl}
              alt={imgPayload.title}
              width={960}
              height={600}
              className="border-divider shadow-window h-auto max-h-full w-auto max-w-full rounded-lg border object-contain"
            />
          </div>
          {imgPayload.caption ? (
            <p className="text-text-secondary text-center text-xs">
              {imgPayload.caption}
            </p>
          ) : null}
        </div>
      ) : (
        <p className="text-text-muted text-xs">No preview item selected.</p>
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
