import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, FileText, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

export interface LegalReaderProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  activePage: "privacy" | "terms";
  children: React.ReactNode;
}

/**
 * Reusable Apple editorial Legal Reader shell for `/privacy` and `/terms`,
 * featuring a sticky frosted navigation bar, segmented switcher, and token-styled card.
 */
export function LegalReader({
  title,
  subtitle,
  lastUpdated,
  activePage,
  children,
}: LegalReaderProps) {
  return (
    <div className="bg-canvas text-text-primary min-h-dvh">
      <header className="border-divider bg-menubar sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Awais — Home"
              className="inline-flex items-center opacity-90 transition-opacity hover:opacity-100"
            >
              <Image
                src="/assets/logos/white-theme-logo.svg"
                alt="Awais"
                width={82}
                height={26}
                className="h-5 w-auto object-contain dark:hidden"
              />
              <Image
                src="/assets/logos/black-theme-logo.svg"
                alt="Awais"
                width={82}
                height={26}
                className="hidden h-5 w-auto object-contain dark:block"
              />
            </Link>
            <Link
              href="/"
              className="border-glass-border bg-surface/75 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Return to macOS Desktop</span>
              <span className="sm:hidden">Desktop</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <nav
              aria-label="Legal documents"
              className="border-divider bg-surface-muted/75 hidden items-center rounded-full border p-0.5 sm:flex"
            >
              <Link
                href="/privacy"
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  activePage === "privacy"
                    ? "bg-surface-elevated text-text-primary shadow-xs"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <ShieldCheck className="size-3" aria-hidden="true" />
                <span>Privacy</span>
              </Link>
              <Link
                href="/terms"
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  activePage === "terms"
                    ? "bg-surface-elevated text-text-primary shadow-xs"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <FileText className="size-3" aria-hidden="true" />
                <span>Terms</span>
              </Link>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-8 sm:py-14">
        <article className="border-divider bg-surface shadow-window rounded-2xl border p-6 sm:p-10">
          <header className="border-divider border-b pb-6">
            <p className="text-os-accent font-mono text-[11px] font-medium tracking-wider uppercase">
              Legal &amp; Governance · Updated {lastUpdated}
            </p>
            <h1 className="text-text-primary mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h1>
            <p className="text-text-secondary mt-2 text-sm leading-relaxed">
              {subtitle}
            </p>
          </header>

          <div className="text-text-secondary mt-6 space-y-6 text-sm leading-relaxed">
            {children}
          </div>
        </article>

        <footer className="text-text-muted mt-8 flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
          <p>
            Copyright &copy; 2026 Muhammad Awais Latif. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-text-primary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-text-primary">
              Terms &amp; License
            </Link>
            <Link href="/llms.txt" className="hover:text-text-primary">
              llms.txt
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
