"use client";

import * as React from "react";
import { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Calendar,
  Check,
  Copy,
  Globe,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import {
  Scene3DBoundary,
  Scene3DSkeleton,
} from "@/components/ui/scene-3d-boundary";
import {
  ABOUT_PROFILE,
  RESUME_DATA,
  SOCIAL_LINKS,
} from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

const DynamicContactGlobeScene = dynamic(
  () => import("./contact-globe-scene").then((m) => m.ContactGlobeScene),
  {
    ssr: false,
    loading: () => <Scene3DSkeleton className="h-full w-full rounded-2xl" />,
  }
);

const PKT_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

let cachedPktClock = "";

function formatPktNow(): string {
  return PKT_FORMATTER.format(new Date());
}

function subscribePktClock(onChange: () => void) {
  cachedPktClock = formatPktNow();
  const id = window.setInterval(() => {
    const next = formatPktNow();
    if (next !== cachedPktClock) {
      cachedPktClock = next;
      onChange();
    }
  }, 15_000);
  return () => window.clearInterval(id);
}

function getPktClockSnapshot(): string {
  if (!cachedPktClock) cachedPktClock = formatPktNow();
  return cachedPktClock;
}

function StaticGlobeFallback({ pktTime }: { pktTime: string }) {
  return (
    <div className="border-divider bg-surface-muted/70 flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border p-5 text-center">
      <div className="border-glass-highlight bg-os-accent-soft text-os-accent flex size-14 items-center justify-center rounded-full border">
        <Globe className="size-7" aria-hidden="true" />
      </div>
      <div>
        <p className="text-text-primary text-xs font-semibold">
          {ABOUT_PROFILE.location}
        </p>
        <p className="text-text-muted mt-0.5 font-mono text-[11px] tabular-nums">
          Local Time: {pktTime || "UTC+5"} · PKT
        </p>
      </div>
    </div>
  );
}

interface ComposerFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // anti-spam honeypot
}

const INITIAL_FORM: ComposerFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

/**
 * Upgraded 2-column macOS Mail/Card `ContactWindow`:
 * Left — validated in-app message composer + quick action pills;
 * Right — lazy WebGL 3D Location/Timezone Globe + live PKT clock.
 */
export function ContactWindow() {
  const win = useWindowStore((s) => s.windows.contact);
  const isFocused = useWindowStore((s) => s.activeWindowId === "contact");

  const pktTime = useSyncExternalStore(
    subscribePktClock,
    getPktClockSnapshot,
    () => ""
  );

  const [form, setForm] = useState<ComposerFormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.website.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg("Please write a short message (at least 10 characters).");
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    form.subject.trim() || `Inquiry from ${form.name.trim()}`
  );
  const mailtoBody = encodeURIComponent(
    `${form.message.trim()}\n\nFrom: ${form.name.trim()} (${form.email.trim()})`
  );

  const githubHref =
    SOCIAL_LINKS.find((s) => s.id === "github")?.href ??
    "https://github.com/MuhammmadAwais";
  const linkedinHref =
    SOCIAL_LINKS.find((s) => s.id === "linkedin")?.href ??
    "https://linkedin.com";
  const twitterHref =
    SOCIAL_LINKS.find((s) => s.id === "twitter")?.href ?? "https://x.com";

  return (
    <WindowFrame id="contact" bodyClassName="bg-window-solid/80 p-5">
      <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-[1.2fr_1fr]">
        {/* Left Column: Message Composer + Quick Action Pills */}
        <div className="flex min-h-0 flex-col justify-between gap-3.5">
          <div>
            <h3 className="text-text-primary text-base font-semibold tracking-tight">
              Let&apos;s Connect
            </h3>
            <p className="text-text-secondary mt-0.5 text-xs">
              Send a message directly or jump straight to your preferred
              channel.
            </p>
          </div>

          {submitted ? (
            <div className="border-divider bg-surface-muted/75 flex flex-1 flex-col justify-center gap-3 rounded-2xl border p-5">
              <div className="bg-os-accent-soft text-os-accent flex size-9 items-center justify-center rounded-full">
                <Sparkles className="size-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-text-primary text-sm font-semibold">
                  Message Validated &amp; Ready
                </h4>
                <p className="text-text-secondary mt-1 text-xs leading-relaxed">
                  Thanks, {form.name.trim() || "friend"}! Automated Supabase
                  persistence &amp; instant email delivery activates in
                  Sub-Phase 4.1 — you can dispatch this draft right now via your
                  mail client.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={`mailto:${RESUME_DATA.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  <span>Open in Mail App</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(INITIAL_FORM);
                  }}
                  className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring rounded-lg border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2"
                >
                  Compose Another
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-1 flex-col gap-2.5"
            >
              {/* Anti-spam honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.website}
                onChange={(e) =>
                  setForm((f) => ({ ...f, website: e.target.value }))
                }
                className="sr-only"
              />

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-text-secondary text-[11px] font-medium">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="border-divider bg-surface text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-8.5 w-full rounded-lg border px-2.5 text-xs focus-visible:outline-2"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-text-secondary text-[11px] font-medium">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    placeholder="you@company.com"
                    className="border-divider bg-surface text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-8.5 w-full rounded-lg border px-2.5 text-xs focus-visible:outline-2"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-text-secondary text-[11px] font-medium">
                  Subject
                </span>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, subject: e.target.value }))
                  }
                  placeholder="Project collaboration, Senior Frontend role…"
                  className="border-divider bg-surface text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-8.5 w-full rounded-lg border px-2.5 text-xs focus-visible:outline-2"
                />
              </label>

              <label className="flex flex-1 flex-col space-y-1">
                <span className="text-text-secondary text-[11px] font-medium">
                  Message
                </span>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="Tell me about the product, timeline, or engineering goal…"
                  className="border-divider bg-surface text-text-primary placeholder:text-text-muted focus-visible:outline-ring min-h-20 flex-1 resize-none rounded-lg border p-2.5 text-xs leading-relaxed focus-visible:outline-2"
                />
              </label>

              {errorMsg ? (
                <p
                  role="alert"
                  className="text-os-danger text-[11px] font-medium"
                >
                  {errorMsg}
                </p>
              ) : null}

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span className="text-text-muted font-mono text-[10.5px]">
                  Protected composer
                </span>
                <button
                  type="submit"
                  className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2"
                >
                  <Send className="size-3.5" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}

          {/* Quick Channel Pills */}
          <div className="border-divider flex flex-wrap items-center gap-1.5 border-t pt-3">
            <a
              href={`mailto:${RESUME_DATA.email}?subject=Schedule%20a%20Call`}
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
            >
              <Calendar className="text-os-danger size-3" aria-hidden="true" />
              <span>Schedule Call</span>
            </a>
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
            >
              <span>GitHub</span>
            </a>
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
            >
              <Image
                src="/assets/icons/linkedin.svg"
                alt=""
                width={12}
                height={12}
                className="size-3 object-contain invert dark:invert-0"
              />
              <span>LinkedIn</span>
            </a>
            <a
              href={twitterHref}
              target="_blank"
              rel="noopener noreferrer"
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
            >
              <span>X</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring ml-auto inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
            >
              {copied ? (
                <>
                  <Check
                    className="text-terminal-green size-3"
                    aria-hidden="true"
                  />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Lazy 3D Global Presence Globe + PKT Clock */}
        <div className="flex min-h-64 flex-col gap-2.5">
          <div className="border-divider bg-surface-muted/70 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2">
            <span className="text-text-primary inline-flex items-center gap-2 text-[11px] font-medium">
              <span
                className={cn(
                  "bg-terminal-green size-2 rounded-full",
                  isFocused && "animate-pulse"
                )}
                aria-hidden="true"
              />
              Available for Global Remote Roles
            </span>

            <span className="border-divider bg-surface text-text-secondary rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums">
              {pktTime ? `${pktTime} PKT` : "PKT (UTC+5)"}
            </span>
          </div>

          <div className="border-divider bg-surface-muted/60 relative min-h-56 flex-1 overflow-hidden rounded-2xl border">
            <Scene3DBoundary
              sceneId="contact-globe"
              active={win.isOpen && !win.isMinimized}
              title="3D Global Presence"
              fallback={<StaticGlobeFallback pktTime={pktTime} />}
            >
              <DynamicContactGlobeScene isPaused={!isFocused} />
            </Scene3DBoundary>

            <span className="border-glass-border bg-window/75 text-text-secondary pointer-events-none absolute bottom-2.5 left-2.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md">
              Pakistan · UTC+5 · Drag to orbit
            </span>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}
