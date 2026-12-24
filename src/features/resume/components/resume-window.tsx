"use client";

import * as React from "react";
import { useState } from "react";
import {
  Download,
  Globe,
  Info,
  Mail,
  MapPin,
  PanelLeft,
  Printer,
  Search,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { RESUME_DATA } from "@/config/portfolio-data";
import { WindowFrame } from "@/features/window-manager";
import { cn } from "@/lib/utils";

const ZOOM_STEPS = [75, 90, 100, 115, 130] as const;

function HighlightedText({
  text,
  query,
}: {
  text: string;
  query: string;
}): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));

  return parts.map((part, idx) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={idx} className="macos-pdf-highlight">
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

/**
 * Exact macOS Sequoia Preview.app PDF Viewer (`resume`):
 * - Unified single Preview title/toolbar (Sidebar toggle, Resume.pdf · Page 1 of 1,
 *   Zoom −/Fit/+, live Search highlighting, Print, and Download)
 * - Collapsible macOS Thumbnail Sidebar with System Blue active page outline
 * - Crisp authentic white A4 print paper sheet floating on Preview matte canvas
 */
export function ResumeWindow() {
  const [zoomIndex, setZoomIndex] = useState<number>(2); // 100%
  const [showSidebar, setShowSidebar] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showDemoNotice, setShowDemoNotice] = useState<boolean>(false);

  const zoomPercent = ZOOM_STEPS[zoomIndex] ?? 100;

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-2">
      {/* Left: Preview Sidebar Toggle + Filename & Page Indicator */}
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
            Page 1 of 1
          </span>
        </div>
      </div>

      {/* Right: Authentic Preview.app Monochrome Tool Cluster */}
      <div
        className="text-text-secondary flex shrink-0 items-center gap-0.5"
        data-no-drag
      >
        {/* Zoom Group */}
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

        {/* Inline PDF Search */}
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
        </div>

        <span className="bg-divider mx-1 h-4 w-px" aria-hidden="true" />

        {/* Print */}
        <button
          type="button"
          onClick={() => window.print()}
          aria-label="Print Resume"
          title="Print"
          className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
        >
          <Printer className="size-3.5" aria-hidden="true" />
        </button>

        {/* Download / Export */}
        {RESUME_DATA.pdfUrl ? (
          <a
            href={RESUME_DATA.pdfUrl}
            download
            aria-label="Download Resume PDF"
            title="Download PDF"
            className="hover:bg-surface-elevated/75 hover:text-text-primary focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2"
          >
            <Download className="size-3.5" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setShowDemoNotice((v) => !v)}
            aria-label="Download Resume PDF"
            title="Export PDF"
            className={cn(
              "focus-visible:outline-ring rounded-md p-1.5 transition-colors focus-visible:outline-2",
              showDemoNotice
                ? "bg-os-accent-soft text-os-accent"
                : "hover:bg-surface-elevated/75 hover:text-text-primary"
            )}
          >
            <Download className="size-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <WindowFrame
      id="resume"
      headerContent={headerContent}
      bodyClassName="flex flex-col overflow-hidden"
    >
      {showDemoNotice ? (
        <div
          role="status"
          className="border-divider bg-os-accent-soft text-text-primary flex items-center justify-between gap-2 border-b px-4 py-2 text-xs"
        >
          <span className="flex items-center gap-2">
            <Info
              className="text-os-accent size-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>
              Printable preview active — use{" "}
              <strong className="font-semibold">Print → Save as PDF</strong> or
              attach final{" "}
              <code className="font-mono">/assets/documents/resume.pdf</code>.
            </span>
          </span>
          <button
            type="button"
            onClick={() => setShowDemoNotice(false)}
            className="text-text-secondary hover:text-text-primary shrink-0 text-[11px] font-medium"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Authentic macOS Preview.app Collapsible Left Thumbnail Rail */}
        {showSidebar ? (
          <aside
            aria-label="PDF page thumbnails"
            className="border-divider bg-sidebar hidden w-28 shrink-0 flex-col items-center gap-2 border-r px-3 py-4 select-none sm:flex"
          >
            <div className="flex flex-col items-center gap-1.5">
              <div className="macos-pdf-paper ring-os-accent relative aspect-[1/1.414] w-16 overflow-hidden rounded-[2px] p-1.5 ring-2 ring-offset-2 ring-offset-transparent">
                <div className="macos-pdf-bar mb-1 h-[2px] w-4 rounded-full" />
                <div className="bg-text-muted/40 mb-1 h-1 w-9 rounded-full" />
                <div className="bg-text-muted/25 mb-2 h-[3px] w-11 rounded-full" />
                <div className="grid grid-cols-3 gap-1">
                  <div className="col-span-2 space-y-1">
                    <div className="bg-text-muted/30 h-[2px] w-full rounded" />
                    <div className="bg-text-muted/25 h-[2px] w-5/6 rounded" />
                    <div className="bg-text-muted/25 h-[2px] w-4/5 rounded" />
                    <div className="bg-text-muted/25 h-[2px] w-full rounded" />
                  </div>
                  <div className="space-y-1">
                    <div className="bg-text-muted/25 h-2 w-full rounded-[1px]" />
                    <div className="bg-text-muted/25 h-2 w-full rounded-[1px]" />
                  </div>
                </div>
              </div>
              <span className="bg-os-accent text-os-accent-foreground py-0.2 rounded px-1.5 font-mono text-[10px] font-medium tabular-nums">
                1
              </span>
            </div>
          </aside>
        ) : null}

        {/* Scrollable Preview Matte Canvas + Crisp White Print A4 Sheet */}
        <div className="macos-preview-canvas flex-1 overflow-auto p-5 sm:p-7">
          <article
            style={{
              transform: `scale(${zoomPercent / 100})`,
            }}
            className="macos-pdf-paper mx-auto w-full max-w-[560px] origin-top rounded-[2px] p-7 transition-transform duration-150 select-text sm:p-9"
          >
            <header className="macos-pdf-border border-b pb-5">
              <div className="macos-pdf-bar mb-3.5 h-[3px] w-11 rounded-full" />
              <h3 className="text-xl font-bold tracking-[-0.025em] sm:text-2xl">
                <HighlightedText text={RESUME_DATA.name} query={searchQuery} />
              </h3>
              <p className="macos-pdf-accent mt-0.5 text-xs font-semibold tracking-[-0.005em]">
                <HighlightedText text={RESUME_DATA.title} query={searchQuery} />
              </p>

              <div className="macos-pdf-muted mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3 opacity-75" aria-hidden="true" />
                  <HighlightedText
                    text={RESUME_DATA.location}
                    query={searchQuery}
                  />
                </span>
                <a
                  href={`mailto:${RESUME_DATA.email}`}
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <Mail className="size-3 opacity-75" aria-hidden="true" />
                  {RESUME_DATA.email}
                </a>
                <a
                  href={RESUME_DATA.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <Globe className="size-3 opacity-75" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </header>

            <div className="mt-6 grid gap-6 sm:grid-cols-[1.6fr_1fr]">
              <div className="space-y-5">
                <section>
                  <h4 className="macos-pdf-subtle mb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase">
                    Profile
                  </h4>
                  <p className="macos-pdf-muted text-[11.5px] leading-[1.68]">
                    <HighlightedText
                      text={RESUME_DATA.summary}
                      query={searchQuery}
                    />
                  </p>
                </section>

                <section>
                  <h4 className="macos-pdf-subtle mb-2.5 font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase">
                    Experience
                  </h4>
                  <div className="space-y-4">
                    {RESUME_DATA.experience.map((exp) => (
                      <div key={exp.role}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h5 className="text-xs font-semibold">
                            <HighlightedText
                              text={exp.role}
                              query={searchQuery}
                            />
                          </h5>
                          <span className="macos-pdf-subtle shrink-0 font-mono text-[10px] tabular-nums">
                            {exp.period}
                          </span>
                        </div>
                        <p className="macos-pdf-accent mt-0.5 text-[11px] font-medium">
                          <HighlightedText
                            text={exp.company}
                            query={searchQuery}
                          />
                        </p>
                        <ul className="macos-pdf-muted mt-1.5 list-disc space-y-1 pl-3.5 text-[11px] leading-[1.6]">
                          {exp.highlights.map((item) => (
                            <li key={item}>
                              <HighlightedText
                                text={item}
                                query={searchQuery}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="space-y-5">
                <section>
                  <h4 className="macos-pdf-subtle mb-2 font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase">
                    Core Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {RESUME_DATA.skills.map((skill) => (
                      <span
                        key={skill}
                        className="macos-pdf-chip rounded border px-2 py-0.5 text-[10.5px] font-medium"
                      >
                        <HighlightedText text={skill} query={searchQuery} />
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="macos-pdf-subtle mb-2 font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase">
                    Education
                  </h4>
                  <div className="space-y-2.5">
                    {RESUME_DATA.education.map((edu) => (
                      <div key={edu.degree}>
                        <p className="text-xs font-semibold">
                          <HighlightedText
                            text={edu.degree}
                            query={searchQuery}
                          />
                        </p>
                        <p className="macos-pdf-muted text-[11px]">
                          <HighlightedText
                            text={edu.institution}
                            query={searchQuery}
                          />
                        </p>
                        <p className="macos-pdf-subtle mt-0.5 font-mono text-[10px] tabular-nums">
                          {edu.period}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </article>
        </div>
      </div>
    </WindowFrame>
  );
}
