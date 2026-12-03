# Master Build Plan — `my-portfolio`

## Core Delivery Philosophy

1. **UI & OS Physics First (Demo Placeholders):** Build and visually verify every macOS/iOS surface against Figma using typed demo placeholders before coupling external APIs or waiting on final video shoots.
2. **One Testable Vertical Step at a Time:** Every step below must compile cleanly (`format:check`, `typecheck`, `lint`, `build`) and be visually verifiable in the browser before advancing `context/progress-tracker.md`.
3. **Zero Bundle Regressions:** Enforce dynamic imports (`next/dynamic`) from day one whenever adding 3D (`R3F`), scroll choreography (`GSAP`/`Lenis`), or `PostHog`.

---

## Phase 1 — Core macOS & iOS Foundation (Figma Base + Demo Placeholders)

### 01 Design Tokens, Dark-First Theme & Typed Demo Data Config

- Update `src/app/globals.css` with the full Apple Liquid Glass `@theme` tokens (`context/ui-tokens.md`) and `prefers-reduced-transparency` / `prefers-reduced-motion` rules.
- Configure `ThemeProvider` (`defaultTheme="dark"`), add `Instrument Serif` display font alongside `GeistSans` & `GeistMono`, and install `zustand`.
- Create `src/config/portfolio-data.ts` holding strictly typed demo placeholder projects, tech stack, socials, blog posts, gallery items, and window metadata.

### 02 Dynamic Shader Wallpaper & Desktop Shortcut Canvas

- Build `src/features/desktop` wallpaper substrate: lightweight Dark/Light GPU/canvas aurora-silk shader that auto-pauses when hidden/covered and falls back to `public/assets/wallpapers/wallpaper-default.png` under reduced motion.
- Render Desktop center hero typography + draggable/clickable Desktop file & project folder icons (`Resume.pdf`, demo Project folders).

### 03 Zustand Window Manager & `WindowFrame` Liquid-Glass Chrome

- Build `src/features/window-manager`: Zustand store (`openWindow`, `closeWindow`, `minimizeWindow`, `toggleMaximize`, `focusWindow`, window payload state).
- Implement `WindowFrame` with `1:1` pointer-captured title-bar dragging, viewport bounds clamping, authentic traffic lights (`×`, `–`, `+` on group hover), critically-damped `apple-design` springs, and `Escape` handling.

### 04 macOS Menu Bar, Working Control Center & Spring-Magnified Dock

- Build the `36px` translucent `MenuBar` (Apple menu, active app title, quick nav links, live clock, `🔍` Spotlight trigger, Editorial View switch, Control Center trigger).
- Build `ControlCenter` popover (Dark/Light toggle, Wallpaper preset selector, UI Sound FX toggle, Editorial Mode toggle).
- Build the bottom `Dock` with cursor-proximity Gaussian spring magnification, active-open indicator dots, tooltips, and bounce-on-launch feedback.

### 05 Core Figma App Windows (Demo Data)

- Build the initial Figma-faithful window views wired to `portfolio-data.ts`:
  - `Finder` (`Work`, `About`, `Resume`, `Archive` sidebar + Project folder drill-down + `Screenshot` & `TLDR.txt` Quick Look windows).
  - `Resume` viewer window (structured preview + PDF download button).
  - `About Me` window (sidebar tabs + developer story).
  - `Photos` Bento gallery window + click-to-zoom lightbox.
  - `Safari` Developer Blog list & article reader.

### 06 Adaptive Mobile iOS Shell (`< 768px`)

- Build `src/features/mobile-shell` matching Figma Row 4 (`402×874`): iOS Status Bar, squircle App Icon grid, frosted bottom Tab Bar, and velocity-aware swipe-to-dismiss spring sheets (`Finder/Projects`, `About`, `Tech Stack`, `Photos`, `Contact`, `Resume`).

---

## Phase 2 — Dual-Route Case Studies, 3-Tier Video System & Scroll Storytelling

### 07 Sonoma Desktop Showreel Widget & QuickTime X Glass Player

- Add the floating `ShowreelWidget` (`6s` silent loop + `"▶ Showreel"` pill) on Desktop & Mobile iOS Home Screen.
- Implement `layoutId` shared-element expansion into the frameless `16:9` `QuickTimePlayer` modal (`30–45s` Showreel with sound, scrub bar, `.vtt` caption toggle, and chapter pills), backed by `src/lib/media/cloudinary.ts` with local placeholder fallback.

### 08 Finder Split Preview Pane with Silent `5–8s` Micro UI Loops

- Add Finder toolbar toggle between **Icon Grid** and **Split Preview Mode**, autoplaying the selected project's silent `5–8s` Micro UI Loop (with automatic image fallback if a project has no loop yet).

### 09 `/projects/[slug]` Dual Routes, Editorial Scroll View & `Lenis` + `GSAP` Case Study Reader

- Install `gsap` + `lenis` behind dynamic imports.
- Build `CaseStudyReader` (usable both inside a maximized macOS window and at standalone `/projects/[slug]`): hero metrics, `90–150s` Walkthrough Video player that docks into **macOS Picture-in-Picture (PiP)** on scroll, SVG architecture reveals, and next-project navigation.
- Build the 1-click **Editorial Scroll View** (`/` alternate recruiter layout) reusing the same typed project data & scroll choreography.

---

## Phase 3 — Lazy 3D `.glb` Scenes & Senior Signature Upgrades

### 10 Lazy `React Three Fiber` Infrastructure & 3D Contact Globe

- Install `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei` strictly behind `next/dynamic` (`ssr: false`).
- Build the upgraded split `Contact.app` UI (left message composer + quick action cards; right interactive **3D Location/Timezone Globe** with live PKT clock & remote availability badge).

### 11 3D Interactive Showcase / `.glb` Quick Look Slot

- Add an on-demand 3D interactive slot (e.g., interactive 3D developer pass in `About Me` and/or `.glb` Quick Look file preview inside `Finder`) enforcing the single-active-WebGL-canvas rule.

### 12 Real Interactive `Terminal.app` + Cached GitHub Stats

- Upgrade `Terminal.app` (`@awais %`): renders Figma's clean Tech Stack matrix immediately on open, plus interactive command execution (`help`, `stack`, `projects`, `open <slug>`, `github`, `showreel`, `contact`, `whoami`, `clear`) backed by cached `GET /api/github`.

### 13 `Cmd+K` Spotlight Command Palette + Streaming "Ask Awais AI"

- Build `Spotlight` (`Cmd+K` / `Ctrl+K` / Menu Bar `🔍`): instant fuzzy search across projects, apps, and theme/resume actions.
- Wire **"Ask Awais AI"** mode using Vercel AI SDK (`ai` + `@ai-sdk/google` Gemini Flash Free Tier) via `POST /api/ai/ask` grounded strictly on portfolio markdown.

---

## Phase 4 — Full-Stack Supabase Backend, Custom-Domain Email & Rate Limiting

### 14 Restore Supabase (`my-portfolio`), Apply Schema/RLS & Keep-Alive Cron

- Restore Supabase project `srkeqfibxaalkruubwlq` (`ACTIVE_HEALTHY`), apply SQL migration creating `contact_messages`, `project_metrics`, and `rate_limit_buckets` + `check_rate_limit` RPC with strict RLS.
- Configure `/api/cron/keep-alive` + `vercel.json` schedule (every 3 days) so Free Tier never auto-pauses.

### 15 End-to-End Contact Pipeline (`Supabase` + `Resend`/SMTP + Auto-Reply)

- Implement `src/lib/email/` adapter (`resend` or `nodemailer` SMTP) + `POST /api/contact` (Zod validation, honeypot, elapsed-time check, IP rate limit, Postgres insert, inbox notification with `replyTo`, and sender confirmation receipt).

### 16 Subtle Case-Study View & Appreciation Counters

- Wire `GET/POST /api/projects/[slug]/metrics` to display real view & appreciation counts inside `CaseStudyReader` and `Finder` preview panes with optimistic UI updates.

---

## Phase 5 — Real Portfolio Content, Showreel & Case Study Asset Swap

### 17 Real Flagship Projects, Case Studies, Blogs & Resume Swap

- Replace demo placeholders in `src/config/portfolio-data.ts` and MDX case studies with Muhammad Awais Latif's finalized project lineup, architecture write-ups, verified metrics, social/calendar URLs, and real `public/assets/documents/resume.pdf`.

### 18 Cloudinary Video Masters, `.glb` Models & Personal Gallery Assets

- Upload Saif's Master Showreel (`1A` + `1B`), Micro UI Loops (`2`), and Case Study Walkthroughs (`3` + `.vtt` captions) to Cloudinary, wire public IDs, and add final `.glb` assets and gallery photos.

---

## Phase 6 — Legal Pages, Security Hardening, Custom Domain & DNS

### 19 Legal Routes (`/privacy`, `/terms`), Proprietary Notice & Security Headers

- Build `/privacy` and `/terms` (plus `About This Portfolio` legal sheet inside macOS Apple menu) aligned with `LICENSE`.
- Configure `Content-Security-Policy`, `Permissions-Policy`, `X-Content-Type-Options`, and `Referrer-Policy` in `next.config.ts`.

### 20 Custom Domain (Name.com / `.tech`) & Email Deliverability Verification

- Attach custom domain to Vercel project `prj_ofejdIHjnYY6wJEP31VvKwlFkrJ6` and verify `MX`, `SPF`, `DKIM`, and `DMARC` records for `contact@<domain>`.

---

## Phase 7 — Performance, SEO, AIO (`/llms.txt`), Analytics & `95–100` Lighthouse

### 21 Vercel Analytics, Speed Insights & Lazy Cookieless PostHog

- Wire `@vercel/analytics`, `@vercel/speed-insights`, and `requestIdleCallback` cookieless `posthog-js` OS event tracking (`trackOsEvent`).

### 22 Full SEO & AIO (`/llms.txt`, JSON-LD, Dynamic OG, Sitemap)

- Implement `sitemap.ts`, `robots.ts`, dynamic OpenGraph images (`opengraph-image.tsx`), JSON-LD (`Person`, `ProfilePage`, `VideoObject`, `SoftwareSourceCode`), and `/llms.txt` + `/llms-full.txt` for AI search crawlers.

### 23 Final Lighthouse (`95–100`), Bundle & Accessibility Audit

- Run bundle analysis, keyboard/screen-reader sweep, cross-browser check (Desktop macOS + Mobile iOS), and Lighthouse audits across `/` and `/projects/[slug]`, resolving every bottleneck until all four Lighthouse categories score `95–100`.
