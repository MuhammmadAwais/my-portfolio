"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function EditorialFooter() {
  return (
    <footer className="editorial-c-space border-editorial-elevated flex flex-wrap items-center justify-between gap-5 border-t pt-7 pb-6">
      <div className="text-editorial-text-500 flex gap-2 text-sm">
        <Link
          href="/terms"
          className="hover:text-editorial-text transition-colors"
        >
          Terms &amp; Conditions
        </Link>
        <span>|</span>
        <Link
          href="/privacy"
          className="hover:text-editorial-text transition-colors"
        >
          Privacy Policy
        </Link>
      </div>

      <div className="flex gap-3">
        <a
          href={SITE_CONFIG.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="editorial-social-icon hover:bg-editorial-muted transition-colors"
        >
          <Image
            src="/editorial/assets/github.svg"
            alt="GitHub"
            width={24}
            height={24}
            className="h-1/2 w-1/2"
          />
        </a>
        <a
          href="https://x.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X / Twitter"
          className="editorial-social-icon hover:bg-editorial-muted transition-colors"
        >
          <Image
            src="/editorial/assets/twitter.svg"
            alt="Twitter"
            width={24}
            height={24}
            className="h-1/2 w-1/2"
          />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="editorial-social-icon hover:bg-editorial-muted transition-colors"
        >
          <Image
            src="/editorial/assets/instagram.svg"
            alt="Instagram"
            width={24}
            height={24}
            className="h-1/2 w-1/2"
          />
        </a>
      </div>

      <p className="text-editorial-text-500 text-sm">
        &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
      </p>
    </footer>
  );
}
