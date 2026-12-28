"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  Download,
  ExternalLink,
  Loader2,
  Printer,
  Search,
  Share,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { RESUME_DATA } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { IosNavBar } from "@/features/mobile-shell/components/ios-ui";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const ZOOM_STEPS = [75, 90, 100, 115, 130, 150] as const;

const DynamicPdfDocumentCanvas = dynamic(
  () => import("@/features/resume").then((m) => m.PdfDocumentCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="macos-preview-canvas flex flex-1 flex-col items-center justify-center gap-2.5 p-8">
        <Loader2
          className="text-text-muted size-5 animate-spin"
          aria-hidden="true"
        />
        <span className="text-text-muted font-mono text-xs">
          Loading Resume.pdf…
        </span>
      </div>
    ),
  }
);

export interface IosResumeViewProps {
  onClose: () => void;
}

/**
 * Authentic mobile iOS Preview PDF Viewer rendering `/assets/resume.pdf`
 * pixel-for-pixel via lazy PDF.js (0 KB on initial `/` load) with working
 * live PDF text search, Retina zoom, native Share, Print, and Download.
 */
export function IosResumeView({ onClose }: IosResumeViewProps) {
  const [zoomIndex, setZoomIndex] = useState(2); // 100% fit-width
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [docMeta, setDocMeta] = useState({
    pageCount: 1,
    activePage: 1,
    matchCount: 0,
  });
  const [printFrameActive, setPrintFrameActive] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const printFrameRef = useRef<HTMLIFrameElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const pdfUrl = RESUME_DATA.pdfUrl ?? "/assets/resume.pdf";
  const zoomPercent = ZOOM_STEPS[zoomIndex] ?? 100;

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleMetaChange = useCallback(
    (meta: { pageCount: number; activePage: number; matchCount: number }) => {
      setDocMeta(meta);
    },
    []
  );

  const triggerIframePrint = useCallback(() => {
    const iframe = printFrameRef.current;
    if (iframe?.contentWindow) {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    }
  }, []);

  const handlePrint = () => {
    if (printFrameActive) {
      triggerIframePrint();
      return;
    }
    setPrintFrameActive(true);
  };

  const handleShare = async () => {
    const fullUrl = `${SITE_CONFIG.url}${pdfUrl}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Awais Latif — Resume.pdf",
          url: fullUrl,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(fullUrl);
      setToast("Resume link copied");
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => setToast(null), 1800);
    } catch {
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <IosNavBar
        title="Resume.pdf"
        backLabel="Home"
        onBack={onClose}
        right={
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => {
                if (v) setSearchQuery("");
                return !v;
              });
            }}
            aria-label="Search inside Resume.pdf"
            aria-pressed={searchOpen}
            className={cn(
              "flex size-8 items-center justify-center rounded-full transition-colors",
              searchOpen ? "bg-os-accent-soft text-os-accent" : "text-os-accent"
            )}
          >
            <Search className="size-4.5" aria-hidden="true" />
          </button>
        }
      />

      {/* Toggleable Live PDF Text Search Bar */}
      {searchOpen ? (
        <div className="border-divider bg-window-solid flex items-center gap-2 border-b px-3.5 py-2">
          <div className="bg-surface-muted flex h-8.5 flex-1 items-center gap-2 rounded-[10px] px-2.5">
            <Search
              className="text-text-muted size-3.5 shrink-0"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find text in Resume.pdf…"
              aria-label="Search inside Resume.pdf"
              autoFocus
              className="text-text-primary placeholder:text-text-muted min-w-0 flex-1 bg-transparent text-[13.5px] outline-none"
            />
            {searchQuery.trim() ? (
              <span className="text-os-accent font-mono text-[11px] font-semibold tabular-nums">
                {docMeta.matchCount}
              </span>
            ) : null}
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="text-text-muted"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <span className="text-text-muted font-mono text-[11px] tabular-nums">
            {docMeta.activePage}/{docMeta.pageCount}
          </span>
        </div>
      ) : null}

      {/* Real Lazy PDF.js Canvas */}
      <DynamicPdfDocumentCanvas
        pdfUrl={pdfUrl}
        zoomPercent={zoomPercent}
        showSidebar={false}
        searchQuery={searchQuery}
        onMetaChange={handleMetaChange}
      />

      {toast ? (
        <div className="quicktime-hud pointer-events-none absolute bottom-[88px] left-1/2 z-20 -translate-x-1/2 rounded-full px-4 py-1.5 text-[12px] font-medium whitespace-nowrap">
          {toast}
        </div>
      ) : null}

      {/* Authentic Working iOS Preview Bottom Action Bar */}
      <div className="border-divider bg-window-solid/95 flex h-[78px] shrink-0 items-start justify-between border-t px-4 pt-2.5 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => void handleShare()}
          aria-label="Share Resume.pdf"
          className="text-os-accent flex size-9 items-center justify-center rounded-full active:opacity-60"
        >
          <Share className="size-5" aria-hidden="true" />
        </button>

        <div className="bg-surface-muted flex items-center gap-0.5 rounded-full px-1.5 py-0.5">
          <button
            type="button"
            onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
            disabled={zoomIndex === 0}
            aria-label="Zoom out"
            className="text-text-primary flex size-7 items-center justify-center rounded-full disabled:opacity-35"
          >
            <ZoomOut className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoomIndex(2)}
            aria-label="Reset zoom to 100%"
            className="text-text-primary px-1.5 font-mono text-[11.5px] font-medium tabular-nums"
          >
            {zoomPercent}%
          </button>
          <button
            type="button"
            onClick={() =>
              setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))
            }
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            aria-label="Zoom in"
            className="text-text-primary flex size-7 items-center justify-center rounded-full disabled:opacity-35"
          >
            <ZoomIn className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handlePrint}
            aria-label="Print Resume.pdf"
            className="text-os-accent flex size-9 items-center justify-center rounded-full active:opacity-60"
          >
            <Printer className="size-4.5" aria-hidden="true" />
          </button>

          <a
            href={pdfUrl}
            download="Awais-Latif-Resume.pdf"
            onClick={() =>
              trackEvent("resume_interaction", {
                action: "downloaded",
                surface: "ios",
              })
            }
            aria-label="Download Resume.pdf"
            className="text-os-accent flex size-9 items-center justify-center rounded-full active:opacity-60"
          >
            <Download className="size-4.5" aria-hidden="true" />
          </a>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("resume_interaction", {
                action: "opened_tab",
                surface: "ios",
              })
            }
            aria-label="Open Resume.pdf in new tab"
            className="text-os-accent flex size-9 items-center justify-center rounded-full active:opacity-60"
          >
            <ExternalLink className="size-4.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {printFrameActive ? (
        <iframe
          ref={printFrameRef}
          src={pdfUrl}
          title="Printable Resume PDF"
          onLoad={triggerIframePrint}
          className="pointer-events-none fixed -left-[9999px] size-px opacity-0"
        />
      ) : null}
    </div>
  );
}
