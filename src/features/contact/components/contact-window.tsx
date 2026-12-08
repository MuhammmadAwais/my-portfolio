"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import { Calendar, Check, Copy, Send, Share2 } from "lucide-react";
import {
  ABOUT_PROFILE,
  RESUME_DATA,
  SOCIAL_LINKS,
} from "@/config/portfolio-data";
import { WindowFrame } from "@/features/window-manager";
import { cn } from "@/lib/utils";

/**
 * macOS Contact Me window (`contact`), matching Figma screen 07:
 * avatar, "Let's Connect" intro, 4 vibrant action cards, and quick email copy.
 * Structured with a clean slot ready for Phase 3 (3D Globe) and Phase 4 (Contact Form).
 */
export function ContactWindow() {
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

  const githubLink =
    SOCIAL_LINKS.find((s) => s.id === "github")?.href ??
    "https://github.com/MuhammmadAwais";
  const linkedinLink =
    SOCIAL_LINKS.find((s) => s.id === "linkedin")?.href ??
    "https://linkedin.com";
  const twitterLink =
    SOCIAL_LINKS.find((s) => s.id === "twitter")?.href ?? "https://x.com";

  const actionCards = [
    {
      id: "schedule",
      label: "Schedule a call",
      href: `mailto:${RESUME_DATA.email}?subject=Project%20Inquiry`,
      bgClass: "bg-os-danger text-os-accent-foreground",
      icon: Calendar,
      external: false,
    },
    {
      id: "email",
      label: "Email me",
      href: `mailto:${RESUME_DATA.email}`,
      bgClass: "bg-terminal-green text-os-accent-foreground",
      icon: Send,
      external: false,
    },
    {
      id: "twitter",
      label: "Twitter / X",
      href: twitterLink,
      bgClass: "bg-os-warning text-canvas",
      icon: Share2,
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: linkedinLink,
      bgClass: "bg-os-accent text-os-accent-foreground",
      iconSrc: "/assets/icons/linkedin.svg",
      external: true,
    },
  ] as const;

  return (
    <WindowFrame id="contact" bodyClassName="bg-window-solid/75 p-6">
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="border-glass-highlight bg-surface-elevated shadow-window flex size-16 items-center justify-center rounded-full border p-2.5">
            <Image
              src={ABOUT_PROFILE.avatarImage}
              alt={ABOUT_PROFILE.name}
              width={48}
              height={48}
              className="size-10 object-contain"
            />
          </div>

          <div>
            <h3 className="text-text-primary text-lg font-semibold tracking-tight">
              Let&apos;s Connect
            </h3>
            <p className="text-text-secondary mt-1 text-sm leading-relaxed">
              Got an idea? A product to engineer? Or just want to talk frontend,
              motion, and AI workflows? I&apos;m in.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {actionCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className={cn(
                  "focus-visible:outline-ring flex h-24 flex-col justify-between rounded-xl p-3.5 text-left text-xs font-semibold shadow-sm transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-97",
                  card.bgClass
                )}
              >
                {"iconSrc" in card ? (
                  <Image
                    src={card.iconSrc}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 shrink-0 object-contain"
                  />
                ) : (
                  <card.icon className="size-4 shrink-0" aria-hidden="true" />
                )}
                <span>{card.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="border-divider bg-surface-muted/70 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs">
          <div className="min-w-0">
            <span className="text-text-muted">Direct email: </span>
            <span className="text-text-primary font-mono">
              {RESUME_DATA.email}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-text-primary text-xs font-medium underline-offset-2 hover:underline"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
            >
              {copied ? (
                <>
                  <Check
                    className="text-terminal-green size-3"
                    aria-hidden="true"
                  />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-3" aria-hidden="true" />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}
