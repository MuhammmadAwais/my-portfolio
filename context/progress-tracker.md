# Progress Tracker — `my-portfolio`

Update this file immediately after completing and verifying every step. Any AI agent reading this file knows the exact current state of the build.

---

## Current Status

- **Current Phase:** Phase 1 — Core macOS & iOS Foundation (Ready to Start)
- **Last Completed:** Phase 0 — Workspace Architecture, Figma Archive, Curated Skills & Context Rewrite
- **Next Up:** Step `01` — Design Tokens (`globals.css`), Dark-First Theme, `Instrument Serif` Font & Typed Demo Data Config

---

## Checklist

### Phase 0 — Workspace, Figma & Architecture Foundation

- [x] Initialize Next.js 16.4, React 19.3, TypeScript strict, Tailwind CSS v4, `motion`, `lucide-react`, `next-themes`, `geist`, and proprietary `LICENSE`
- [x] Verify Figma (`Ckc3mQpX1w8g1oz7TrBHf6`), Vercel (`prj_ofejdIHjnYY6wJEP31VvKwlFkrJ6`), and Supabase (`srkeqfibxaalkruubwlq`) connections
- [x] Organize Feature-Sliced `src/`, archive Figma screens/XML/tokens (`context/designs/macos-portfolio/`), separate `public/assets/`, and curate 10 workspace skills in `.agents/skills/`
- [x] Finalize architecture scenarios (`docs/architecture/`), Saif's video brief (`docs/references/video-brief-for-saif.md`), and rewrite `AGENTS.md`, `DESIGN.md`, `memory.md`, and all `context/*.md` files

### Phase 1 — Core macOS & iOS Foundation (Figma Base + Demo Placeholders)

- [ ] `01` Design Tokens (`globals.css`), Dark-First Theme, `Instrument Serif` Display Font & Typed Demo Data Config
- [ ] `02` Dynamic Shader Wallpaper & Desktop Shortcut Canvas
- [ ] `03` Zustand Window Manager & `WindowFrame` Liquid-Glass Chrome
- [ ] `04` macOS Menu Bar, Working Control Center & Spring-Magnified Dock
- [ ] `05` Core Figma App Windows (`Finder`, `Resume`, `About Me`, `Photos`, `Safari`, static-ready `Terminal`)
- [ ] `06` Adaptive Mobile iOS Shell (`< 768px` Home Screen, Tab Bar & Spring Sheets)

### Phase 2 — Dual-Route Case Studies, 3-Tier Video System & Scroll Storytelling

- [ ] `07` Sonoma Desktop Showreel Widget (`6s` loop) → Shared-Element `QuickTime X` Glass Player (`30–45s` Showreel)
- [ ] `08` Finder Split Preview Pane with Silent `5–8s` Project Micro UI Loops
- [ ] `09` `/projects/[slug]` Dual Routes, 1-Click Editorial Scroll View & `Lenis` + `GSAP` Case Study Reader w/ PiP

### Phase 3 — Lazy 3D `.glb` Scenes & Senior Signature Upgrades

- [ ] `10` Lazy `React Three Fiber` Infrastructure & Interactive 3D Globe in `Contact.app`
- [ ] `11` 3D Interactive Showcase / `.glb` Quick Look Slot (`About Me` / `Finder`)
- [ ] `12` Real Interactive `Terminal.app` (`@awais %` CLI + Cached GitHub Stats)
- [ ] `13` `Cmd+K` Spotlight Command Palette + Streaming "Ask Awais AI" (Gemini Flash Free Tier)

### Phase 4 — Full-Stack Supabase Backend, Custom-Domain Email & Rate Limiting

- [ ] `14` Restore Supabase (`srkeqfibxaalkruubwlq`), Apply Schema/RLS & 3-Day Keep-Alive Cron
- [ ] `15` End-to-End Contact Pipeline (`Supabase` + `Resend`/SMTP Custom-Domain Email & Auto-Reply)
- [ ] `16` Subtle Case-Study View & Appreciation Counters

### Phase 5 — Real Portfolio Content, Showreel & Case Study Asset Swap

- [ ] `17` Real Flagship Projects, Case Studies, Blogs & `resume.pdf` Swap
- [ ] `18` Cloudinary Video Masters (Saif's Showreel, Loops & Walkthroughs), `.glb` Models & Gallery Photos

### Phase 6 — Legal Pages, Security Hardening, Custom Domain & DNS

- [ ] `19` Legal Routes (`/privacy`, `/terms`), Proprietary Notice & Security Headers
- [ ] `20` Custom Domain (Name.com / `.tech`) & `MX` / `SPF` / `DKIM` / `DMARC` Verification

### Phase 7 — Performance, SEO, AIO (`/llms.txt`), Analytics & `95–100` Lighthouse

- [ ] `21` Vercel Analytics, Speed Insights & Lazy Cookieless PostHog OS Telemetry
- [ ] `22` Full SEO & AIO Suite (`sitemap.ts`, `robots.ts`, Dynamic OG, JSON-LD, `/llms.txt` & `/llms-full.txt`)
- [ ] `23` Final Lighthouse (`95–100`), Bundle & Accessibility Audit

---

## Architectural Decisions Locked

- **Entry & Routing:** Direct-to-macOS Desktop (`>=768px`) + Adaptive iOS Shell (`<768px`) + `/projects/[slug]` crawlable routes + 1-click Editorial Scroll View.
- **3-Tier Video System ($0 Cloudinary CDN):** `1` Master Showreel (`30–45s` w/ sound in QuickTime + `6s` silent Sonoma Desktop Widget cut), `1` silent `5–8s` Micro UI Loop per project in Finder/Cards, and `90–150s` Voice-Over Walkthroughs w/ PiP inside top Case Studies.
- **Motion & 3D Budget (`95+` Lighthouse):** `motion/react` critically-damped springs on critical path; `three`/`R3F`, `gsap`/`lenis`, and `posthog-js` strictly code-split / deferred.
- **$0 Backend Stack:** Git-backed TS/MDX content + Supabase (`srkeqfibxaalkruubwlq`) operational tables + 3-day keep-alive schedule + unified `Resend`/SMTP custom-domain email adapter + Gemini Flash Free Tier for `Cmd+K` "Ask Awais AI".
