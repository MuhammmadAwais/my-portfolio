"use client";

import * as React from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import {
  Check,
  Copy,
  Globe,
  Loader2,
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
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const DynamicContactGlobeScene = dynamic(
  () => import("./contact-globe-scene").then((m) => m.ContactGlobeScene),
  {
    ssr: false,
    loading: () => <Scene3DSkeleton className="h-full w-full rounded-full" />,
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
  let timerId: number | null = null;

  const syncAndSchedule = () => {
    const next = formatPktNow();
    if (next !== cachedPktClock) {
      cachedPktClock = next;
      onChange();
    }
    if (document.hidden) return;
    const msUntilNextMinute = 60_000 - (Date.now() % 60_000) + 50;
    timerId = window.setTimeout(syncAndSchedule, msUntilNextMinute);
  };

  const handleVisibilityChange = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
    if (!document.hidden) {
      syncAndSchedule();
    }
  };

  cachedPktClock = formatPktNow();
  if (!document.hidden) {
    const msUntilNextMinute = 60_000 - (Date.now() % 60_000) + 50;
    timerId = window.setTimeout(syncAndSchedule, msUntilNextMinute);
  }
  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    if (timerId !== null) window.clearTimeout(timerId);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}

function getPktClockSnapshot(): string {
  if (!cachedPktClock) cachedPktClock = formatPktNow();
  return cachedPktClock;
}

function StaticGlobeFallback({ pktTime }: { pktTime: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
      <div className="border-glass-highlight bg-os-accent-soft text-os-accent flex size-14 items-center justify-center rounded-full border">
        <Globe className="size-7" aria-hidden="true" />
      </div>
      <p className="text-text-secondary font-mono text-[11px] tabular-nums">
        {ABOUT_PROFILE.location} · {pktTime || "UTC+5"}
      </p>
    </div>
  );
}

interface ComposerFormState {
  name: string;
  email: string;
  message: string;
  website: string; // anti-spam honeypot
}

const INITIAL_FORM: ComposerFormState = {
  name: "",
  email: "",
  message: "",
  website: "",
};

/**
 * Minimalist Luxury macOS Contact window (`contact`):
 * Left — serene 3-field composer (`Name`, `Email`, `Message`) + quiet single-line
 * copy-email & social links; Right — borderless floating 3D Earth Globe anchored
 * by a single calm live PKT status line.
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryMeta, setDeliveryMeta] = useState<{
    savedToDatabase: boolean;
    deliveryStatus: string;
    provider: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const mountedAtRef = useRef<number>(0);
  const copiedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    mountedAtRef.current = Date.now();
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.email);
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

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
    setIsSubmitting(true);

    try {
      const elapsedMs = mountedAtRef.current
        ? Date.now() - mountedAtRef.current
        : 2000;

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: "macOS Portfolio Inquiry",
          message: trimmedMessage,
          website: form.website,
          elapsedMs,
        }),
      });

      const json = (await res.json().catch(() => null)) as {
        data?: {
          savedToDatabase?: boolean;
          deliveryStatus?: string;
          provider?: string;
        };
        error?: { message?: string };
      } | null;

      if (!res.ok) {
        trackEvent("contact_submitted", {
          surface: "os_window",
          status: "error",
        });
        setErrorMsg(
          json?.error?.message ?? "Could not send message. Please try again."
        );
        return;
      }

      trackEvent("contact_submitted", {
        surface: "os_window",
        status: "success",
      });
      setDeliveryMeta({
        savedToDatabase: Boolean(json?.data?.savedToDatabase),
        deliveryStatus: json?.data?.deliveryStatus ?? "pending",
        provider: json?.data?.provider ?? "none",
      });
      setSubmitted(true);
    } catch {
      trackEvent("contact_submitted", {
        surface: "os_window",
        status: "error",
      });
      setErrorMsg("Network error submitting your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`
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
  const instagramHref =
    SOCIAL_LINKS.find((s) => s.id === "instagram")?.href ??
    "https://www.instagram.com/awaisbusinessofficial/";

  return (
    <WindowFrame
      id="contact"
      bodyClassName="bg-window-solid/85 overflow-y-auto"
    >
      <div className="grid h-full min-h-full grid-cols-1 md:grid-cols-[1.15fr_1fr]">
        {/* Left Column: Minimalist 3-Field macOS Composer */}
        <div className="flex min-h-0 flex-col justify-between gap-5 p-6 sm:p-7">
          <div>
            <h3 className="text-text-primary text-lg font-semibold tracking-[-0.02em]">
              Let&apos;s Connect
            </h3>
            <p className="text-text-secondary mt-1 text-xs leading-relaxed">
              Share your product, role, or timeline — replies within 24 hours.
            </p>
          </div>

          {submitted ? (
            <div className="flex flex-1 flex-col justify-center gap-3.5 py-4">
              <div className="bg-os-accent-soft text-os-accent flex size-9 items-center justify-center rounded-full">
                <Sparkles className="size-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-text-primary text-sm font-semibold">
                  {deliveryMeta?.deliveryStatus === "sent"
                    ? "Message Sent"
                    : deliveryMeta?.savedToDatabase
                      ? "Message Received"
                      : "Message Ready"}
                </h4>
                <p className="text-text-secondary mt-1 text-xs leading-relaxed">
                  Thank you, {form.name.trim() || "friend"}.{" "}
                  {deliveryMeta?.deliveryStatus === "sent"
                    ? "Your note has been delivered and an auto-reply confirmation is on its way."
                    : "Your note is saved safely in my inbox — I'll follow up shortly."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`mailto:${RESUME_DATA.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-opacity hover:opacity-90 focus-visible:outline-2"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  <span>Open in Mail</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setDeliveryMeta(null);
                    setForm(INITIAL_FORM);
                  }}
                  className="text-text-secondary hover:text-text-primary focus-visible:outline-ring rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
                >
                  Write another
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => void handleSubmit(e)}
              noValidate
              className="flex flex-1 flex-col gap-3.5"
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

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-text-muted block text-[11px] font-medium">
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
                    className="border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus:border-os-accent/60 h-9 w-full rounded-lg border px-3 text-xs transition-colors focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-text-muted block text-[11px] font-medium">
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
                    className="border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus:border-os-accent/60 h-9 w-full rounded-lg border px-3 text-xs transition-colors focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-1 flex-col space-y-1.5">
                <span className="text-text-muted block text-[11px] font-medium">
                  Message
                </span>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="Tell me about the product, timeline, or engineering role…"
                  className="border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus:border-os-accent/60 min-h-28 flex-1 resize-none rounded-lg border p-3 text-xs leading-relaxed transition-colors focus:outline-none"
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

              <div className="flex items-center justify-end pt-0.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="size-3.5 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send className="size-3" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Quiet Single-Line Direct Channels Footer */}
          <div className="border-divider flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-[11px]">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="text-text-secondary hover:text-text-primary focus-visible:outline-ring inline-flex cursor-pointer items-center gap-1.5 font-mono transition-colors focus-visible:outline-2"
            >
              {copied ? (
                <>
                  <Check
                    className="text-terminal-green size-3"
                    aria-hidden="true"
                  />
                  <span className="text-terminal-green">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="size-3 opacity-70" aria-hidden="true" />
                  <span>{RESUME_DATA.email}</span>
                </>
              )}
            </button>

            <nav
              aria-label="Social links"
              className="text-text-muted flex items-center gap-3"
            >
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors"
              >
                GitHub
              </a>
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors"
              >
                Instagram
              </a>
            </nav>
          </div>
        </div>

        {/* Right Column: Borderless Floating 3D Earth Globe Studio */}
        <div className="border-divider relative flex min-h-64 flex-col items-center justify-between border-t p-5 md:border-t-0 md:border-l">
          <div className="relative min-h-56 w-full flex-1">
            <Scene3DBoundary
              sceneId="contact-globe"
              active={win.isOpen && !win.isMinimized}
              title="3D Global Presence"
              fallback={<StaticGlobeFallback pktTime={pktTime} />}
            >
              <DynamicContactGlobeScene isPaused={!isFocused} />
            </Scene3DBoundary>
          </div>

          <p className="text-text-secondary flex items-center justify-center gap-2 pt-2 font-mono text-[11px] tabular-nums">
            <span
              className={cn(
                "bg-terminal-green size-1.5 rounded-full",
                isFocused && "animate-pulse"
              )}
              aria-hidden="true"
            />
            <span>Available</span>
            <span className="text-text-muted">·</span>
            <span>Islamabad, PKT</span>
            {pktTime ? (
              <>
                <span className="text-text-muted">·</span>
                <span className="text-text-primary">{pktTime}</span>
              </>
            ) : null}
          </p>
        </div>
      </div>
    </WindowFrame>
  );
}
