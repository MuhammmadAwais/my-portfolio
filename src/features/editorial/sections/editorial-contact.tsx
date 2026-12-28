"use client";

import * as React from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DeveloperAnimationName } from "@/features/editorial/data/editorial-data";
import type { AvatarReactionMood } from "@/features/editorial/components/developer-avatar";
import { EditorialAlert } from "@/features/editorial/components/editorial-ui";
import { EditorialHeading } from "@/features/editorial/components/editorial-heading";
import { trackEvent } from "@/lib/analytics";

const DynamicContactAvatarStage = dynamic(
  () =>
    import("@/features/editorial/components/contact-avatar-stage").then(
      (m) => m.ContactAvatarStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <span className="border-editorial-muted border-t-editorial-text inline-block h-6 w-6 animate-spin rounded-full border-2" />
        <span className="text-editorial-text-500 font-mono text-xs">
          Loading 3D Character...
        </span>
      </div>
    ),
  }
);

type ContactFieldName = "name" | "email" | "message";

interface AlertState {
  show: boolean;
  text: string;
  type: "success" | "danger";
}

type FieldErrors = Partial<Record<ContactFieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

function subscribeDesktopViewport(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getIsDesktopViewport() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getServerDesktopViewport() {
  return false;
}

function validateSingleField(
  field: ContactFieldName,
  rawValue: string
): string | undefined {
  const value = rawValue.trim();
  if (field === "name") {
    if (value.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    return undefined;
  }
  if (field === "email") {
    if (!EMAIL_PATTERN.test(value)) {
      return "Please enter a valid email address.";
    }
    return undefined;
  }
  if (value.length < 10) {
    return "Please write at least 10 characters so I have context.";
  }
  return undefined;
}

export function EditorialContact() {
  const mountedAtRef = useRef<number>(0);
  const typingTimerRef = useRef<number | null>(null);
  const overrideTimerRef = useRef<number | null>(null);
  const alertTimerRef = useRef<number | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const isDesktop = useSyncExternalStore(
    subscribeDesktopViewport,
    getIsDesktopViewport,
    getServerDesktopViewport
  );

  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<ContactFieldName | null>(
    null
  );
  const [typingField, setTypingField] = useState<ContactFieldName | null>(null);
  const [statusOverride, setStatusOverride] = useState<
    "error" | "success" | null
  >(null);
  const [errorBannerHint, setErrorBannerHint] = useState<string>("");
  const [impulseKey, setImpulseKey] = useState(0);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const [alert, setAlert] = useState<AlertState>({
    show: false,
    text: "",
    type: "success",
  });
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "", // anti-spam honeypot
  });

  useEffect(() => {
    mountedAtRef.current = Date.now();
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
      if (overrideTimerRef.current !== null) {
        window.clearTimeout(overrideTimerRef.current);
      }
      if (alertTimerRef.current !== null) {
        window.clearTimeout(alertTimerRef.current);
      }
    };
  }, []);

  const showTimedAlert = (next: AlertState, durationMs = 4500) => {
    if (alertTimerRef.current !== null) {
      window.clearTimeout(alertTimerRef.current);
    }
    setAlert(next);
    alertTimerRef.current = window.setTimeout(() => {
      setAlert((prev) => ({ ...prev, show: false }));
    }, durationMs);
  };

  const triggerStatusOverride = (
    next: "error" | "success",
    durationMs: number,
    hint = ""
  ) => {
    if (overrideTimerRef.current !== null) {
      window.clearTimeout(overrideTimerRef.current);
    }
    setErrorBannerHint(hint);
    setStatusOverride(next);
    setImpulseKey((k) => k + 1);
    overrideTimerRef.current = window.setTimeout(() => {
      setStatusOverride(null);
    }, durationMs);
  };

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === "website") return;
    const field = name as ContactFieldName;

    // Clear inline error & error shake immediately as the user fixes the field
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (statusOverride === "error") {
      setStatusOverride(null);
    }

    setTypingField(field);
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
    }
    typingTimerRef.current = window.setTimeout(() => {
      setTypingField(null);
    }, 1600);
  };

  const handleFieldFocus = (field: ContactFieldName) => {
    setFocusedField(field);
  };

  const handleFieldBlur = (field: ContactFieldName) => {
    setFocusedField((prev) => (prev === field ? null : prev));
    const currentVal = form[field];
    if (currentVal.trim().length > 0) {
      const err = validateSingleField(field, currentVal);
      if (err) {
        setFieldErrors((prev) => ({ ...prev, [field]: err }));
        triggerStatusOverride(
          "error",
          3400,
          "Hold on — check the highlighted field"
        );
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors: FieldErrors = {
      name: validateSingleField("name", form.name),
      email: validateSingleField("email", form.email),
      message: validateSingleField("message", form.message),
    };
    const activeErrors = Object.fromEntries(
      Object.entries(errors).filter(([, v]) => Boolean(v))
    ) as FieldErrors;

    if (Object.keys(activeErrors).length > 0) {
      setFieldErrors(activeErrors);
      setTypingField(null);
      triggerStatusOverride(
        "error",
        4000,
        "Almost there — fix the highlighted fields"
      );
      showTimedAlert({
        show: true,
        text:
          activeErrors.name ??
          activeErrors.email ??
          activeErrors.message ??
          "Please complete all required fields.",
        type: "danger",
      });

      if (activeErrors.name) {
        nameInputRef.current?.focus();
      } else if (activeErrors.email) {
        emailInputRef.current?.focus();
      } else if (activeErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    setTypingField(null);
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: "Editorial Portfolio Inquiry",
          message: form.message.trim(),
          website: form.website,
          elapsedMs:
            mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 5000,
        }),
      });

      const payload = (await response.json()) as {
        error?: { message?: string };
      };

      if (!response.ok) {
        const message =
          payload.error?.message ?? "Unable to send your message.";
        trackEvent("contact_submitted", {
          surface: "editorial_page",
          status: "error",
        });
        triggerStatusOverride(
          "error",
          4500,
          "Delivery issue — let's try once more"
        );
        showTimedAlert({
          show: true,
          text: message,
          type: "danger",
        });
        return;
      }

      trackEvent("contact_submitted", {
        surface: "editorial_page",
        status: "success",
      });
      triggerStatusOverride("success", 5800);
      showTimedAlert(
        {
          show: true,
          text: "Thank you for your message — I will get back to you shortly.",
          type: "success",
        },
        5500
      );
      setForm({ name: "", email: "", message: "", website: "" });
    } catch {
      trackEvent("contact_submitted", {
        surface: "editorial_page",
        status: "error",
      });
      triggerStatusOverride(
        "error",
        4500,
        "Connection hiccup — please retry shortly"
      );
      showTimedAlert({
        show: true,
        text: "Network error — please try again shortly.",
        type: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  // Derive live 3D character animation, mood, and status readout
  let mood: AvatarReactionMood = "idle";
  let animationName: DeveloperAnimationName = "idle";
  let statusText = "Standing by — say hello";

  if (loading) {
    mood = "sending";
    animationName = "salute";
    statusText = "Dispatching your message...";
  } else if (statusOverride === "success") {
    mood = "success";
    animationName = "victory";
    statusText = "Message received — talk soon!";
  } else if (statusOverride === "error") {
    mood = "error";
    animationName = "idle";
    statusText = errorBannerHint || "Hold on — check the highlighted field";
  } else if (typingField === "message") {
    mood = "messaging";
    animationName = "clapping";
    statusText = "Reading your message...";
  } else if (typingField === "name") {
    mood = "typing";
    animationName = "salute";
    statusText = "Nice to meet you — listening...";
  } else if (typingField === "email") {
    mood = "typing";
    animationName = "salute";
    statusText = "Noting your email coordinates...";
  } else if (focusedField === "message") {
    mood = "focused";
    animationName = "idle";
    statusText = "Ready for your project details...";
  } else if (focusedField !== null) {
    mood = "focused";
    animationName = "idle";
    statusText = "Listening attentively...";
  }

  return (
    <section className="editorial-c-space my-12 sm:my-16" id="contact">
      {alert.show && <EditorialAlert type={alert.type} text={alert.text} />}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        {/* Left Column — Interactive 3D Developer Character Stage (Desktop Only) */}
        <div className="border-editorial-elevated bg-editorial-surface relative hidden flex-col justify-between overflow-hidden rounded-2xl border shadow-2xl lg:col-span-5 lg:flex lg:min-h-[650px]">
          {/* Subtle mood-reactive ambient studio backdrop */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-700",
              mood === "error"
                ? "bg-os-danger/15"
                : mood === "success"
                  ? "bg-terminal-green/15"
                  : mood === "typing" ||
                      mood === "messaging" ||
                      mood === "sending"
                    ? "bg-editorial-accent/22"
                    : "bg-editorial-elevated/40"
            )}
          />

          {/* Stage Top Status Header */}
          <div className="border-editorial-elevated bg-editorial-bg/60 relative z-10 flex items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-5">
            <div
              className={cn(
                "inline-flex min-w-0 items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300",
                mood === "error"
                  ? "border-os-danger/50 bg-os-danger/10 text-os-danger"
                  : mood === "success"
                    ? "border-terminal-green/50 bg-terminal-green/10 text-terminal-green"
                    : mood === "typing" ||
                        mood === "messaging" ||
                        mood === "sending"
                      ? "border-editorial-accent-bright/45 bg-editorial-accent/20 text-editorial-text"
                      : "border-editorial-elevated bg-editorial-surface text-editorial-text-600"
              )}
              aria-live="polite"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span
                  className={cn(
                    "absolute inline-flex h-full w-full rounded-full opacity-75",
                    mood === "idle" || mood === "focused" ? "" : "animate-ping",
                    mood === "error"
                      ? "bg-os-danger"
                      : mood === "success"
                        ? "bg-terminal-green"
                        : mood === "typing" ||
                            mood === "messaging" ||
                            mood === "sending"
                          ? "bg-editorial-accent-bright"
                          : "bg-editorial-text-500"
                  )}
                />
                <span
                  className={cn(
                    "relative inline-flex h-2 w-2 rounded-full",
                    mood === "error"
                      ? "bg-os-danger"
                      : mood === "success"
                        ? "bg-terminal-green"
                        : mood === "typing" ||
                            mood === "messaging" ||
                            mood === "sending"
                          ? "bg-editorial-accent-bright"
                          : "bg-editorial-text-500"
                  )}
                />
              </span>
              <span className="truncate">{statusText}</span>
            </div>

            <span className="text-editorial-text-500 hidden shrink-0 font-mono text-[11px] sm:inline">
              Drag to rotate
            </span>
          </div>

          {/* 3D R3F Character Canvas (mounted only on desktop >= 1024px) */}
          <div className="relative z-10 h-auto w-full flex-1">
            {isDesktop ? (
              <DynamicContactAvatarStage
                animationName={animationName}
                mood={mood}
                impulseKey={impulseKey}
              />
            ) : null}
          </div>

          {/* Stage Bottom Metadata Footer */}
          <div className="border-editorial-elevated bg-editorial-bg/45 text-editorial-text-500 relative z-10 flex items-center justify-between border-t px-5 py-3 font-mono text-[11px]">
            <span>Awais • Live 3D Avatar</span>
            <span>UTC+5 • Direct Inbox</span>
          </div>
        </div>

        {/* Right Column — macOS Terminal-Framed Contact Form */}
        <div className="border-editorial-elevated bg-editorial-surface flex flex-col overflow-hidden rounded-2xl border shadow-lg lg:col-span-7 dark:shadow-2xl">
          {/* macOS Terminal Chrome Header */}
          <div className="border-editorial-elevated bg-editorial-bg/60 flex items-center justify-between border-b px-5 py-3.5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="bg-traffic-close h-3 w-3 rounded-full" />
              <span className="bg-traffic-minimize h-3 w-3 rounded-full" />
              <span className="bg-traffic-maximize h-3 w-3 rounded-full" />
            </div>
            <span className="text-editorial-text-500 font-mono text-xs">
              awais@portfolio ~ /contact
            </span>
            <span className="w-11" aria-hidden="true" />
          </div>

          {/* Form Content */}
          <div className="flex flex-1 flex-col justify-center p-6 sm:p-10">
            <EditorialHeading
              as="h1"
              lead="Let's"
              accent="talk"
              className="sm:text-4xl"
            />
            <p className="text-editorial-text-600 mt-3.5 text-[15px] leading-[1.76] sm:text-base">
              Whether you&apos;re looking to build a new website, improve your
              existing platform, or bring a unique project to life, I&apos;m
              here to help.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-9 flex flex-col space-y-6"
            >
              {/* Hidden anti-spam honeypot */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleFieldChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <label className="flex flex-col space-y-2.5">
                <span className="editorial-field-label">Full Name</span>
                <input
                  ref={nameInputRef}
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleFieldChange}
                  onFocus={() => handleFieldFocus("name")}
                  onBlur={() => handleFieldBlur("name")}
                  required
                  minLength={2}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={
                    fieldErrors.name ? "contact-name-error" : undefined
                  }
                  className={cn(
                    "editorial-field-input border transition-colors",
                    fieldErrors.name
                      ? "border-os-danger/70"
                      : "focus:border-editorial-muted border-transparent"
                  )}
                  placeholder="ex., John Doe"
                />
                {fieldErrors.name && (
                  <span
                    id="contact-name-error"
                    className="text-os-danger text-xs font-medium"
                  >
                    {fieldErrors.name}
                  </span>
                )}
              </label>

              <label className="flex flex-col space-y-2.5">
                <span className="editorial-field-label">Email address</span>
                <input
                  ref={emailInputRef}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleFieldChange}
                  onFocus={() => handleFieldFocus("email")}
                  onBlur={() => handleFieldBlur("email")}
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={
                    fieldErrors.email ? "contact-email-error" : undefined
                  }
                  className={cn(
                    "editorial-field-input border transition-colors",
                    fieldErrors.email
                      ? "border-os-danger/70"
                      : "focus:border-editorial-muted border-transparent"
                  )}
                  placeholder="ex., johndoe@gmail.com"
                />
                {fieldErrors.email && (
                  <span
                    id="contact-email-error"
                    className="text-os-danger text-xs font-medium"
                  >
                    {fieldErrors.email}
                  </span>
                )}
              </label>

              <label className="flex flex-col space-y-2.5">
                <span className="editorial-field-label">Your message</span>
                <textarea
                  ref={messageInputRef}
                  name="message"
                  value={form.message}
                  onChange={handleFieldChange}
                  onFocus={() => handleFieldFocus("message")}
                  onBlur={() => handleFieldBlur("message")}
                  required
                  minLength={10}
                  rows={5}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "contact-message-error" : undefined
                  }
                  className={cn(
                    "editorial-field-input border transition-colors",
                    fieldErrors.message
                      ? "border-os-danger/70"
                      : "focus:border-editorial-muted border-transparent"
                  )}
                  placeholder="Share your thoughts or inquiries..."
                />
                {fieldErrors.message && (
                  <span
                    id="contact-message-error"
                    className="text-os-danger text-xs font-medium"
                  >
                    {fieldErrors.message}
                  </span>
                )}
              </label>

              <button
                className="editorial-field-btn"
                type="submit"
                disabled={loading}
              >
                <span>{loading ? "Sending..." : "Send Message"}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
