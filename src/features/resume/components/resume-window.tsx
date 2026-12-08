"use client";

import * as React from "react";
import { useState } from "react";
import {
  Download,
  Globe,
  Info,
  Mail,
  MapPin,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { RESUME_DATA } from "@/config/portfolio-data";
import { WindowFrame } from "@/features/window-manager";
import { cn } from "@/lib/utils";

const ZOOM_STEPS = [85, 100, 115] as const;

/**
 * macOS Preview-style Resume window (`resume`), matching Figma screen 02
 * with zoom controls, download action/placeholder notice, and 2-column executive layout.
 */
export function ResumeWindow() {
  const [zoomIndex, setZoomIndex] = useState<number>(1);
  const [showDemoNotice, setShowDemoNotice] = useState(false);

  const zoomPercent = ZOOM_STEPS[zoomIndex] ?? 100;

  return (
    <WindowFrame id="resume" bodyClassName="flex flex-col overflow-hidden">
      {/* Viewer Control Toolbar */}
      <div className="border-divider bg-surface-muted/75 text-text-secondary flex h-10 shrink-0 items-center justify-between border-b px-3.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="border-divider bg-surface text-text-primary rounded-md border px-2 py-0.5 font-mono text-[11px] tabular-nums">
            Page 1 / 1
          </span>
          {!RESUME_DATA.pdfUrl ? (
            <span className="border-divider bg-surface-elevated/70 text-text-muted hidden rounded-md border px-2 py-0.5 text-[10px] font-medium sm:inline-block">
              Interactive Preview
            </span>
          ) : null}
        </div>

        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Zoom controls"
        >
          <button
            type="button"
            onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
            disabled={zoomIndex === 0}
            aria-label="Zoom out"
            className="hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
          >
            <ZoomOut className="size-3.5" aria-hidden="true" />
          </button>
          <span className="text-text-primary w-11 text-center font-mono text-[11px] font-medium tabular-nums">
            {zoomPercent}%
          </span>
          <button
            type="button"
            onClick={() =>
              setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))
            }
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            aria-label="Zoom in"
            className="hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
          >
            <ZoomIn className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        {RESUME_DATA.pdfUrl ? (
          <a
            href={RESUME_DATA.pdfUrl}
            download
            className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-opacity hover:opacity-90 focus-visible:outline-2"
          >
            <Download className="size-3" aria-hidden="true" />
            Download PDF
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setShowDemoNotice((v) => !v)}
            className={cn(
              "focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2",
              showDemoNotice
                ? "bg-os-accent-soft text-os-accent"
                : "bg-os-accent text-os-accent-foreground hover:opacity-90"
            )}
          >
            <Download className="size-3" aria-hidden="true" />
            Download PDF
          </button>
        )}
      </div>

      {showDemoNotice ? (
        <div
          role="status"
          className="border-divider bg-os-accent-soft text-text-primary flex items-center gap-2 border-b px-4 py-2 text-xs"
        >
          <Info
            className="text-os-accent size-3.5 shrink-0"
            aria-hidden="true"
          />
          <span>
            Final{" "}
            <code className="font-mono">/assets/documents/resume.pdf</code> is
            scheduled for Sub-Phase 5.2 — viewing interactive executive preview.
          </span>
        </div>
      ) : null}

      {/* Scrollable A4 Document Stage */}
      <div className="bg-surface-muted/45 flex-1 overflow-auto p-4 sm:p-6">
        <article
          style={{
            transform: `scale(${zoomPercent / 100})`,
          }}
          className="border-divider bg-surface text-text-primary shadow-window mx-auto max-w-[520px] origin-top rounded-xl border p-6 transition-transform duration-150"
        >
          <header className="border-divider border-b pb-4">
            <div className="bg-os-accent mb-3 h-1 w-12 rounded-full" />
            <h3 className="text-lg font-bold tracking-tight sm:text-xl">
              {RESUME_DATA.name}
            </h3>
            <p className="text-os-accent mt-0.5 text-xs font-medium">
              {RESUME_DATA.title}
            </p>

            <div className="text-text-secondary mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" aria-hidden="true" />
                {RESUME_DATA.location}
              </span>
              <a
                href={`mailto:${RESUME_DATA.email}`}
                className="hover:text-text-primary inline-flex items-center gap-1 transition-colors"
              >
                <Mail className="size-3" aria-hidden="true" />
                {RESUME_DATA.email}
              </a>
              <a
                href={RESUME_DATA.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary inline-flex items-center gap-1 transition-colors"
              >
                <Globe className="size-3" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </header>

          <div className="mt-5 grid gap-5 sm:grid-cols-[1.55fr_1fr]">
            <div className="space-y-4">
              <section>
                <h4 className="text-text-muted mb-1.5 text-[10px] font-semibold tracking-wider uppercase">
                  Profile
                </h4>
                <p className="text-text-secondary text-xs leading-relaxed">
                  {RESUME_DATA.summary}
                </p>
              </section>

              <section>
                <h4 className="text-text-muted mb-2 text-[10px] font-semibold tracking-wider uppercase">
                  Experience
                </h4>
                <div className="space-y-3.5">
                  {RESUME_DATA.experience.map((exp) => (
                    <div key={exp.role}>
                      <div className="flex items-baseline justify-between gap-2">
                        <h5 className="text-text-primary text-xs font-semibold">
                          {exp.role}
                        </h5>
                        <span className="text-text-muted shrink-0 font-mono text-[10px] tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-text-secondary text-[11px] font-medium">
                        {exp.company}
                      </p>
                      <ul className="text-text-secondary mt-1.5 list-disc space-y-1 pl-3.5 text-[11px] leading-relaxed">
                        {exp.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-4">
              <section>
                <h4 className="text-text-muted mb-2 text-[10px] font-semibold tracking-wider uppercase">
                  Core Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {RESUME_DATA.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border-divider bg-surface-muted text-text-secondary rounded-md border px-2 py-0.5 text-[10.5px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-text-muted mb-2 text-[10px] font-semibold tracking-wider uppercase">
                  Education
                </h4>
                <div className="space-y-2">
                  {RESUME_DATA.education.map((edu) => (
                    <div key={edu.degree}>
                      <p className="text-text-primary text-xs font-semibold">
                        {edu.degree}
                      </p>
                      <p className="text-text-secondary text-[11px]">
                        {edu.institution}
                      </p>
                      <p className="text-text-muted font-mono text-[10px] tabular-nums">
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
    </WindowFrame>
  );
}
