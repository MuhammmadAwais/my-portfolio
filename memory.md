# Memory — Architecture Alignment, Video Spec & Complete Context Rewrite

Last updated: 2026-12-03 23:05:00

## What was built

1. **Workspace Restructuring & Figma Extraction (Commit `d0f266c`):**
   - Cleaned all duplicate PDFs, foreign AutoNexa/JobPilot/PrepWise clutter, and `__MACOSX` zip junk.
   - Extracted the `MacOS Portfolio (Copy)` Figma project (`Ckc3mQpX1w8g1oz7TrBHf6`) into `context/designs/macos-portfolio/` (10 native `1440×900` / `1280×720` PNG screens, 3,320-line XML hierarchy, 32-frame `design-specs.md`, `figma-variables.json`, UI vectors, and isolated reference `index.css` / `constants.reference.js`) and sorted clean icons/wallpapers/placeholders into `public/assets/`.
   - Pruned 13 bloated/conflicting skills and locked 10 curated skills in `.agents/skills/` (`architect`, `imprint`, `recover`, `remember`, `review`, `tailwind-patterns`, `frontend-design`, `web-design-guidelines`, `apple-design`, `animation-vocabulary`).
2. **Full Architecture Pack, Saif Video Brief & Context Suite Rewrite:**
   - Authored `docs/architecture/{README,01-navigation-and-3d-scenarios,02-backend-media-email-scenarios,MASTER-ARCHITECTURE}.md` and `docs/references/video-brief-for-saif.md`.
   - Rewrote `AGENTS.md`, `DESIGN.md`, and all `context/*.md` files (`project-overview.md`, `architecture.md`, `ui-tokens.md`, `ui-rules.md`, `ui-registry.md`, `code-standards.md`, `library-docs.md`, `build-plan.md`, `progress-tracker.md`) from scratch for Muhammad Awais Latif's flagship portfolio.

## Decisions made

- **Adaptive Apple Ecosystem + Dual Routes:** Instant `100dvh` macOS Sequoia Desktop on `>=768px`, native-feeling iOS Home Screen + spring sheets on `<768px`, plus crawlable `/projects/[slug]` routes and a 1-click **Editorial Scroll View** toggle for busy recruiters and `100/100` SEO/AIO.
- **3-Tier Video System ($0 Cloudinary Free Tier):** `1` Master Showreel (`30–45s` w/ audio in QuickTime + `6s` silent Sonoma Desktop Widget cut), `5–8s` silent Micro UI Loops in Finder's Split Preview pane, and `90–150s` Voice-Over Case Study Walkthroughs with sticky Picture-in-Picture on scroll.
- **Code-Split 3D & Scroll Suite (`95+` Lighthouse):** `motion/react` handles initial OS springs; `React Three Fiber` (`.glb` slots like the 3D Contact Globe), `GSAP ScrollTrigger + Lenis` (inside Case Studies / Editorial View), and cookieless `PostHog` load strictly via dynamic imports / idle callbacks.
- **Signature Anti-Clone Upgrades:** Dark-First Apple Liquid Glass (`Geist Sans` + `Instrument Serif` italic display accent + `Geist Mono`), `Cmd+K` Spotlight with streaming **"Ask Awais AI"** (`@ai-sdk/google` Gemini Flash Free Tier), interactive `@awais %` Terminal + cached GitHub stats, working Control Center, and split `Contact.app` (`Resend` Free / custom-domain SMTP + Supabase `srkeqfibxaalkruubwlq` with a 3-day keep-alive cron).
- **Demo Placeholders First:** Phases 1–4 use typed demo placeholders so UI/backend engineering proceeds immediately while real project copy, videos, and custom domain assets are prepared for Phase 5.

## Problems solved

- Resolved how to integrate videos, 3D `.glb` scenes, and scroll-triggered storytelling inside a `100dvh` locked macOS desktop without breaking Apple HIG or hurting Lighthouse LCP/TBT.
- Designed a $0/month media, email (`contact@<domain>`), AI, database, and cookieless analytics architecture within permanent free tiers.

## Current state

- Next.js `16.4.6` workspace compiles, lints, typechecks, and builds cleanly (`0` errors).
- All governance, design, architecture, editor brief, and context documents are finalized and synchronized; zero foreign template text remains in active context files.
- Note: Git commits in this sandboxed shell cannot push over Windows `schannel` (`SEC_E_UNTRUSTED_ROOT`); run `git push origin main` from a local terminal to sync GitHub/Vercel.

## Next session starts with

- Execute **Phase 1 — Step `01`** in `context/build-plan.md`: apply Apple Liquid Glass `@theme` tokens to `src/app/globals.css`, configure Dark-First `ThemeProvider` + `Instrument Serif` display font, install `zustand`, and create `src/config/portfolio-data.ts` with typed demo placeholders.

## Open questions

- Final project roster, Cloudinary video IDs from Saif, real `resume.pdf`, and exact Name.com / `.tech` custom domain will be plugged in during Phases 5–6.
