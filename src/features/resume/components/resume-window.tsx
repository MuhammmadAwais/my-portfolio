"use client";

import * as React from "react";
import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  Download,
  ExternalLink,
  Loader2,
  PanelLeft,
  Printer,
  Search,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { RESUME_DATA } from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const ZOOM_STEPS = [75, 90, 100, 115, 130, 150] as const;

const DynamicPdfDocumentCanvas = dynamic(
  () =>
    import("@/features/resume/components/pdf-document-canvas").then(
      (m) => m.PdfDocumentCanvas
    ),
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

/**
 * Exact macOS Sequoia Preview.app PDF Viewer (`resume`):
 * - Renders the real `/assets/resume.pdf` file pixel-for-pixel via lazy-loaded
 *   PDF.js (0 KB on initial `/` load, auto-updates whenever `public/assets/resume.pdf`
 *   is replaced)
 * - Unified Preview title/toolbar: collapsible Thumbnails Sidebar, live Page X of Y,
 *   75%–150% Retina zoom, real PDF text search highlighting, direct PDF Print,
 *   Download, and Open in New Tab
 */
export function ResumeWindow() {
  const win = useWindowStore((s) => s.windows.resume);
  const [zoomIndex, setZoomIndex] = useState<number>(2); // 100%
  const [showSidebar, setShowSidebar] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [docMeta, setDocMeta] = useState({
    pageCount: 1,
    activePage: 1,
    matchCount: 0,
  });
  const [printFrameActive, setPrintFrameActive] = useState(false);

  const printFrameRef = useRef<HTMLIFrameElement>(null);
  const pdfUrl = RESUME_DATA.pdfUrl ?? "/assets/resume.pdf";
  const zoomPercent = ZOOM_STEPS[zoomIndex] ?? 100;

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

  const handlePrintPdf = () => {
    if (printFrameActive) {
      triggerIframePrint();
      return;
    }
    setPrintFrameActive(true);
  };

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-2">
      {/* Left: Preview Sidebar Toggle + Filename & Live Page Readout */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          data-no-drag
          onClick={() => setShowSidebar((v) => !v)}
          aria-label="Toggle thumbnails sidebar"
          aria-pressed={showSidebar}
          title="Show/Hide Thumbnails"
          className={cn(
            "focus-visible:outline-ring hidden rounded-md p-1.5 transition-colors focus-visible:outline-2 sm:inline-flex",
            showSidebar
              ? "bg-surface-elevated/80 text-text-primary"
              : "text-text-secondary hover:bg-surface-elevated/60 hover:text-text-primary"
          )}
        >
          <PanelLeft className="size-3.5" aria-hidden="true" />
        </button>

        <div className="flex min-w-0 items-baseline gap-1.5">
          <h2 className="text-text-primary truncate text-[13px] font-semibold tracking-[-0.005em]">
            Resume.pdf
          </h2>
          <span className="text-text-muted hidden shrink-0 text-[11px] tabular-nums md:inline">
            Page {docMeta.activePage} of {docMeta.pageCount}
          </span>
        </div>
      </div>

      {/* Right: Authentic Preview.app Monochrome Tool Cluster */}
      <div
        className="text-text-secondary flex shrink-0 items-center gap-0.5"
        data-no-drag
      >
        <button
          type="button"
          onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
          disabled={zoomIndex === 0}
          aria-label="Zoom out"
          title="Zoom Out"
          className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
        >
          <ZoomOut className="size-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setZoomIndex(2)}
          aria-label="Reset zoom to 100%"
          title="Actual Size (100%)"
          className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md px-1.5 py-1 font-mono text-[11px] font-medium tabular-nums transition-colors focus-visible:outline-2"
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
          title="Zoom In"
          className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
        >
          <ZoomIn className="size-3.5" aria-hidden="true" />
        </button>

        <span
          className="bg-divider mx-1 hidden h-4 w-px sm:inline-block"
          aria-hidden="true"
        />

        {/* Real PDF Text Search */}
        <div className="relative hidden items-center sm:flex">
          <Search
            className="text-text-muted pointer-events-none absolute left-2 size-3"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            aria-label="Search inside Resume.pdf"
            className="border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-6.5 w-24 rounded-md border pr-2 pl-6.5 text-[11px] transition-all focus:w-32 focus-visible:outline-2"
          />
          {searchQuery.trim() ? (
            <span className="text-text-muted ml-1.5 font-mono text-[10px] tabular-nums">
              {docMeta.matchCount}
            </span>
          ) : null}
        </div>

        <span className="bg-divider mx-1 h-4 w-px" aria-hidden="true" />

        <button
          type="button"
          onClick={handlePrintPdf}
          aria-label="Print Resume.pdf"
          title="Print PDF"
          className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
        >
          <Printer className="size-3.5" aria-hidden="true" />
        </button>

        <a
          href={pdfUrl}
          download="Awais-Latif-Resume.pdf"
          onClick={() =>
            trackEvent("resume_interaction", {
              action: "downloaded",
              surface: "os_resume_app",
            })
          }
          aria-label="Download Resume.pdf"
          title="Download PDF"
          className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
        >
          <Download className="size-3.5" aria-hidden="true" />
        </a>

        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("resume_interaction", {
              action: "opened_tab",
              surface: "os_resume_app",
            })
          }
          aria-label="Open Resume.pdf in new tab"
          title="Open in New Tab"
          className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
        >
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  return (
    <WindowFrame
      id="resume"
      headerContent={headerContent}
      bodyClassName="flex flex-col overflow-hidden"
    >
      {win.isOpen && !win.isMinimized ? (
        <>
          <DynamicPdfDocumentCanvas
            pdfUrl={pdfUrl}
            zoomPercent={zoomPercent}
            showSidebar={showSidebar}
            searchQuery={searchQuery}
            onMetaChange={handleMetaChange}
          />
          {/* On-demand same-origin iframe mounted only when Print is clicked */}
          {printFrameActive ? (
            <iframe
              ref={printFrameRef}
              src={pdfUrl}
              title="Printable Resume PDF"
              onLoad={triggerIframePrint}
              className="pointer-events-none fixed -left-[9999px] size-px opacity-0"
            />
          ) : null}
        </>
      ) : null}
    </WindowFrame>
  );
}
