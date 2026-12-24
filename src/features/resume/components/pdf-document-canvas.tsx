"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExtractedTextRun {
  str: string;
  /** Normalized 0..1 coordinates relative to unscaled page dimensions */
  x: number;
  y: number;
  w: number;
  h: number;
}

interface ExtractedLink {
  url: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PageMeta {
  pageNumber: number;
  width: number;
  height: number;
  textRuns: readonly ExtractedTextRun[];
  links: readonly ExtractedLink[];
}

export interface PdfDocumentCanvasProps {
  pdfUrl: string;
  zoomPercent: number;
  showSidebar: boolean;
  searchQuery: string;
  onMetaChange?: (meta: {
    pageCount: number;
    activePage: number;
    matchCount: number;
  }) => void;
}

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  meta: PageMeta;
  fitWidthPx: number;
  zoomPercent: number;
  searchQuery: string;
  pageRef: (el: HTMLDivElement | null) => void;
}

function PdfPageCanvas({
  pdfDoc,
  meta,
  fitWidthPx,
  zoomPercent,
  searchQuery,
  pageRef,
}: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // At 100% zoom, page fits comfortably inside the current Preview stage width
  // (capped at 760px in fullscreen so reading line-length stays crisp and centered).
  const baseScale = Math.max(0.45, Math.min(1.4, fitWidthPx / meta.width));
  const scale = baseScale * (zoomPercent / 100);
  const cssWidth = Math.round(meta.width * scale);
  const cssHeight = Math.round(meta.height * scale);

  useEffect(() => {
    const canvas = canvasRef.current;
    return () => {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null =
      null;

    async function paint() {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const page: PDFPageProxy = await pdfDoc.getPage(meta.pageNumber);
      if (cancelled) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const viewport = page.getViewport({ scale });

      canvas.width = Math.max(1, Math.floor(viewport.width * dpr));
      canvas.height = Math.max(1, Math.floor(viewport.height * dpr));
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      renderTask = page.render({
        canvas,
        viewport,
        transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
      });

      try {
        await renderTask.promise;
      } catch {
        // Expected cancellation during rapid zoom changes
      }
    }

    void paint();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, meta.pageNumber, scale]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchedRuns = useMemo(() => {
    if (!normalizedQuery) return [];
    return meta.textRuns.filter((run) =>
      run.str.toLowerCase().includes(normalizedQuery)
    );
  }, [meta.textRuns, normalizedQuery]);

  return (
    <div
      ref={pageRef}
      style={{ width: cssWidth, height: cssHeight }}
      className="macos-pdf-paper relative mx-auto shrink-0 overflow-hidden rounded-[2px]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Live Search Match Highlights Directly Over Matching PDF Text */}
      {matchedRuns.length > 0 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {matchedRuns.map((run, idx) => (
            <span
              key={idx}
              style={{
                left: `${run.x * 100}%`,
                top: `${run.y * 100}%`,
                width: `${Math.max(run.w * 100, 1.5)}%`,
                height: `${Math.max(run.h * 100, 1.4)}%`,
              }}
              className="macos-pdf-highlight absolute opacity-55 mix-blend-multiply"
            />
          ))}
        </div>
      ) : null}

      {/* Real Clickable PDF Link Annotations */}
      {meta.links.length > 0 ? (
        <div className="pointer-events-none absolute inset-0">
          {meta.links.map((link, idx) => (
            <a
              key={`${link.url}-${idx}`}
              href={link.url}
              target={link.url.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                link.url.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={`Open ${link.url}`}
              style={{
                left: `${link.x * 100}%`,
                top: `${link.y * 100}%`,
                width: `${link.w * 100}%`,
                height: `${link.h * 100}%`,
              }}
              className="hover:bg-os-accent/15 pointer-events-auto absolute rounded-[2px] transition-colors"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

interface PdfThumbnailProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  isActive: boolean;
  hasMatch: boolean;
  onSelect: () => void;
}

function PdfThumbnail({
  pdfDoc,
  pageNumber,
  isActive,
  hasMatch,
  onSelect,
}: PdfThumbnailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    return () => {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null =
      null;

    async function paintThumb() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const page = await pdfDoc.getPage(pageNumber);
      if (cancelled) return;

      const base = page.getViewport({ scale: 1 });
      const thumbScale = 140 / base.width;
      const viewport = page.getViewport({ scale: thumbScale });

      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));

      renderTask = page.render({ canvas, viewport });
      try {
        await renderTask.promise;
      } catch {
        // Ignore cancellation
      }
    }

    void paintThumb();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, pageNumber]);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Jump to page ${pageNumber}`}
      aria-current={isActive ? "page" : undefined}
      className="group/thumb focus-visible:outline-ring flex flex-col items-center gap-1.5 focus-visible:outline-2"
    >
      <div
        className={cn(
          "macos-pdf-paper relative w-16 overflow-hidden rounded-[2px] transition-all",
          isActive
            ? "ring-os-accent ring-2 ring-offset-2 ring-offset-transparent"
            : "opacity-80 group-hover/thumb:opacity-100"
        )}
      >
        <canvas ref={canvasRef} className="block h-auto w-full" />
        {hasMatch ? (
          <span
            aria-hidden="true"
            className="bg-os-warning absolute top-1 right-1 size-2 rounded-full"
          />
        ) : null}
      </div>
      <span
        className={cn(
          "py-0.2 rounded px-1.5 font-mono text-[10px] tabular-nums transition-colors",
          isActive
            ? "bg-os-accent text-os-accent-foreground font-medium"
            : "text-text-muted group-hover/thumb:text-text-primary"
        )}
      >
        {pageNumber}
      </span>
    </button>
  );
}

/**
 * Lazy-loaded native PDF.js document engine rendering the exact `/assets/resume.pdf`
 * file pixel-for-pixel at full Retina DPI with live miniature thumbnails, clickable
 * PDF link annotations, and real text search highlights inside macOS Preview.app.
 */
export function PdfDocumentCanvas({
  pdfUrl,
  zoomPercent,
  showSidebar,
  searchQuery,
  onMetaChange,
}: PdfDocumentCanvasProps) {
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [pages, setPages] = useState<readonly PageMeta[]>([]);
  const [activePage, setActivePage] = useState(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [stageWidth, setStageWidth] = useState(560);
  const stageRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateWidth = () => {
      const next = Math.max(280, Math.floor(el.clientWidth));
      setStageWidth((prev) => (Math.abs(prev - next) >= 4 ? next : prev));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [pdfDoc, showSidebar]);

  useEffect(() => {
    let cancelled = false;
    let activeLoadingTask: { destroy: () => Promise<void> } | null = null;
    let activeDoc: PDFDocumentProxy | null = null;
    const refsMap = pageRefs.current;

    async function loadPdf() {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
        activeLoadingTask = loadingTask;
        const doc = await loadingTask.promise;
        activeDoc = doc;
        if (cancelled) {
          void doc.cleanup(false);
          void loadingTask.destroy();
          return;
        }

        const extractedPages: PageMeta[] = [];
        for (let pageNum = 1; pageNum <= doc.numPages; pageNum += 1) {
          const page = await doc.getPage(pageNum);
          if (cancelled) return;

          const viewport = page.getViewport({ scale: 1 });
          const textContent = await page.getTextContent();
          const annotations = await page.getAnnotations();

          const textRuns: ExtractedTextRun[] = [];
          for (const rawItem of textContent.items) {
            if (!("str" in rawItem) || !rawItem.str.trim()) continue;
            const tx = rawItem.transform;
            const fontH = Math.hypot(tx[2] ?? 0, tx[3] ?? 0) || 12;
            const xPx = tx[4] ?? 0;
            const yBaselinePdf = tx[5] ?? 0;
            const yTopPx = viewport.height - yBaselinePdf - fontH * 0.88;
            textRuns.push({
              str: rawItem.str,
              x: Math.max(0, xPx / viewport.width),
              y: Math.max(0, yTopPx / viewport.height),
              w: Math.max(0.01, (rawItem.width || fontH) / viewport.width),
              h: Math.max(0.012, (fontH * 1.15) / viewport.height),
            });
          }

          const links: ExtractedLink[] = [];
          for (const ann of annotations) {
            const url = typeof ann.url === "string" ? ann.url : null;
            const rect = Array.isArray(ann.rect) ? ann.rect : null;
            if (!url || !rect || rect.length < 4) continue;
            const [x1, y1, x2, y2] = rect as [number, number, number, number];
            const left = Math.min(x1, x2);
            const right = Math.max(x1, x2);
            const bottom = Math.min(y1, y2);
            const top = Math.max(y1, y2);
            links.push({
              url,
              x: left / viewport.width,
              y: (viewport.height - top) / viewport.height,
              w: (right - left) / viewport.width,
              h: (top - bottom) / viewport.height,
            });
          }

          extractedPages.push({
            pageNumber: pageNum,
            width: viewport.width,
            height: viewport.height,
            textRuns,
            links,
          });
        }

        if (cancelled) return;
        setPdfDoc(doc);
        setPages(extractedPages);
        setErrorMsg(null);
      } catch {
        if (!cancelled) {
          setErrorMsg("Unable to load Resume.pdf preview.");
        }
      }
    }

    void loadPdf();

    return () => {
      cancelled = true;
      refsMap.clear();
      if (activeDoc) {
        void activeDoc.cleanup(false);
      }
      if (activeLoadingTask) {
        void activeLoadingTask.destroy();
      }
    };
  }, [pdfUrl]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchCountByPage = useMemo(() => {
    const map = new Map<number, number>();
    if (!normalizedQuery) return map;
    for (const p of pages) {
      let count = 0;
      for (const run of p.textRuns) {
        if (run.str.toLowerCase().includes(normalizedQuery)) {
          count += 1;
        }
      }
      if (count > 0) map.set(p.pageNumber, count);
    }
    return map;
  }, [pages, normalizedQuery]);

  const totalMatches = useMemo(() => {
    let sum = 0;
    for (const count of matchCountByPage.values()) sum += count;
    return sum;
  }, [matchCountByPage]);

  useEffect(() => {
    onMetaChange?.({
      pageCount: pages.length || 1,
      activePage,
      matchCount: totalMatches,
    });
  }, [pages.length, activePage, totalMatches, onMetaChange]);

  const scrollToPage = (pageNum: number) => {
    setActivePage(pageNum);
    pageRefs.current
      .get(pageNum)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleStageScroll = () => {
    const container = stageRef.current;
    if (!container || pages.length <= 1) return;
    const midY =
      container.getBoundingClientRect().top + container.clientHeight * 0.35;
    let closestPage = 1;
    let closestDist = Number.POSITIVE_INFINITY;
    for (const p of pages) {
      const node = pageRefs.current.get(p.pageNumber);
      if (!node) continue;
      const dist = Math.abs(node.getBoundingClientRect().top - midY);
      if (dist < closestDist) {
        closestDist = dist;
        closestPage = p.pageNumber;
      }
    }
    setActivePage((prev) => (prev === closestPage ? prev : closestPage));
  };

  const fitWidthPx = Math.min(Math.max(260, stageWidth - 52), 760);

  if (errorMsg) {
    return (
      <div className="macos-preview-canvas flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-text-secondary text-sm">{errorMsg}</p>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-os-accent text-os-accent-foreground rounded-lg px-3.5 py-1.5 text-xs font-medium"
        >
          Open Resume.pdf Directly
        </a>
      </div>
    );
  }

  if (!pdfDoc || pages.length === 0) {
    return (
      <div className="macos-preview-canvas flex flex-1 flex-col items-center justify-center gap-2.5 p-8">
        <Loader2
          className="text-text-muted size-5 animate-spin"
          aria-hidden="true"
        />
        <span className="text-text-muted font-mono text-xs">
          Rendering Resume.pdf…
        </span>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden">
      {/* Real Live macOS Preview Left Thumbnail Sidebar */}
      {showSidebar ? (
        <aside
          aria-label="PDF page thumbnails"
          className="border-divider bg-sidebar hidden w-28 shrink-0 flex-col items-center gap-3.5 overflow-y-auto border-r px-3 py-4 select-none sm:flex"
        >
          {pages.map((p) => (
            <PdfThumbnail
              key={p.pageNumber}
              pdfDoc={pdfDoc}
              pageNumber={p.pageNumber}
              isActive={activePage === p.pageNumber}
              hasMatch={(matchCountByPage.get(p.pageNumber) ?? 0) > 0}
              onSelect={() => scrollToPage(p.pageNumber)}
            />
          ))}
        </aside>
      ) : null}

      {/* Scrollable Matte Preview Stage with Exact Retina PDF Pages */}
      <div
        ref={stageRef}
        onScroll={handleStageScroll}
        className="macos-preview-canvas flex-1 overflow-auto p-5 sm:p-6"
      >
        <div className="flex flex-col items-center gap-6">
          {pages.map((meta) => (
            <PdfPageCanvas
              key={meta.pageNumber}
              pdfDoc={pdfDoc}
              meta={meta}
              fitWidthPx={fitWidthPx}
              zoomPercent={zoomPercent}
              searchQuery={searchQuery}
              pageRef={(el) => {
                if (el) {
                  pageRefs.current.set(meta.pageNumber, el);
                } else {
                  pageRefs.current.delete(meta.pageNumber);
                }
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
