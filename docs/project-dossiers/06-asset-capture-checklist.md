# Awais's Local `60fps` Video Vault & Missing WebP Capture Runbook

> **Purpose:** Single step-by-step execution checklist for Awais to capture (1) all missing/recaptured `16:10` WebP screenshots for `my-portfolio/public/assets/projects/` (Phase `7.2` Media Drop) and (2) all raw `60fps` desktop & mobile video clips + brand logos across all 12 local repositories into `04-raw-60fps-captures/<slug>/` for Saif's luxury edit.  
> **PII & NDA Hygiene Rule:** Never capture real user emails, personal phone numbers, UIDs, `.env` files, or private GitHub URLs. Use only synthetic English inputs or seeded demo data — on **Integri Ops Admin**, **Lotessa Admin**, and **Ride With Pals Admin**, film ONLY aggregate charts, calibration bins, and public blog/club views!

---

## 1. Master Retina / HiDPI `60fps` Recording Setup

Before recording any clip or screenshot:

1. **Fresh Clean Chrome / Edge Incognito Profile:**
   - Hide Bookmarks Bar (`Ctrl+Shift+B`), disable all extensions (no Grammarly, ad-block icons, translation popups, or floating cursor dots unless native to the site).
   - Never include Windows taskbar, clock, or browser tab bar in captures — record strictly the clean viewport (`F11` Fullscreen or OBS Window/Crop).
2. **HiDPI / Retina Sharpness Trick:**
   - **Desktop `16:9` Video:** Record at **`2560×1440`** (native 2K) or **`1920×1080` at `DPR = 2.0`** (via Chrome DevTools Responsive Toolbar or `110%–125%` zoom), **`60 fps` Constant Frame Rate (CFR)**, `MP4` (`H.264` High Profile, `20+ Mbps`, `Rec.709`).
   - **Desktop `16:10` Screenshots:** Capture at **`1600×1000`** (`DPR = 2` → crisp `3200×2000` downscaled cleanly to `1600×1000` `.webp`, quality `82–86`, scrollbars hidden, zero top/bottom letterbox bars, pointer parked off-viewport).
   - **Mobile Mockup Video (`iPhone 16 Pro`):** Chrome DevTools Device Toolbar (`Ctrl+Shift+M`) → **`402 × 874`**, **`DPR = 3.0`** → hard-refresh so mobile breakpoints & touch layouts mount cleanly → record at **`60 fps` CFR**.
3. **Mandatory `6%` Safe-Margin Rule:** Keep all key clicks, inputs, and animated headlines inside the **central `88%` safe zone** so rounded macOS glass frames and bottom transport bars never clip them.
4. **Realistic English Inputs Only:** Type clean, domain-accurate English strings listed in each row below — never `"test"`, `"asdf"`, or `"12345"`.

---

## 2. Missing & Recapture `16:10` WebP Screenshots Checklist (`my-portfolio/public/assets/projects/`)

> **Zero-404 Status:** `src/config/portfolio-data.ts` currently wires **100% existing `.webp` files** so zero images 404 today. Once you capture each `.webp` below and drop it into `public/assets/projects/<slug>/`, we swap the marked `// Phase 7.2 swap:` lines cleanly in Phase `7.2`.

### High-Priority Mandatory `NEW GAP` Captures (`11` Files)

- [ ] **`conversion-motion-lab/saif-hero.webp`** _(Saif Portfolio — New 5th Tab · Mandatory)_
  - **URL:** Live **`https://saiflatif.me/`** (wait `~2.5s` for Lottie preloader wipe to finish)
  - **Viewport / State:** `1600×1000`, `scrollY = 0` showing `SAIF°` header, staggered `WHERE / RAW CLIPS / BECOMES / CINEMATICS`, and 3 floating metallic 3D shapes.
- [ ] **`conversion-motion-lab/saif-showreel.webp`** _(Saif Portfolio — New 5th Tab · Mandatory)_
  - **URL:** Live **`https://saiflatif.me/#section-about-me`**
  - **Viewport / State:** `1600×1000` showing editorial bio split + Edge-streamed `16:9` inline showreel paused on a vivid color-graded frame (not a black fade).
- [ ] **`conversion-motion-lab/saif-case-study.webp`** _(Saif Portfolio — New 5th Tab · Mandatory)_
  - **URL:** Live **`https://saiflatif.me/work/showreel`**
  - **Viewport / State:** `1600×1000` (`~140px` scroll) showing header pills + `16:9` cinema player paused once so the dark glassmorphic scrubber HUD stays visible.
- [ ] **`integri-ai/admin-calibration.webp`** _(Integri Ops Admin — High Priority)_
  - **Command / URL:** `datta-able-free-react-admin-template` → `npm start` (`http://localhost:5173/personalization/calibration`)
  - **Viewport / State:** `1600×1000` dark theme showing Calibration bins & 5-tab Personalization nav (**ZERO personal user emails/UIDs**).
- [ ] **`integri-ai/admin-usage-models.webp`** _(Integri Ops Admin — High Priority)_
  - **Command / URL:** `datta-able-free-react-admin-template` → `npm start` (`http://localhost:5173/system/usage` or `/system/models`)
  - **Viewport / State:** `1600×1000` dark theme showing multi-provider model usage telemetry charts (**ZERO personal user PII**).
- [ ] **`autonexa/dealer-floor.webp`** _(AutoNexa Dealer Trading Floor — High Priority)_
  - **Command / URL:** `camp` → `npm run dev` (`http://localhost:3000/en/dealer/inventory`)
  - **Viewport / State:** `1600×1000` dark Obsidian theme showing seeded Canadian wholesale cards, PostGIS km distance badges & `SealedBidSlip` CAD drawer open.
- [ ] **`autonexa/admin-audit-chain.webp`** _(AutoNexa Law-25 Audit Chain — High Priority)_
  - **Command / URL:** `camp` → `npm run dev` (`http://localhost:3000/en/admin/audit-log`)
  - **Viewport / State:** `1600×1000` dark theme showing green `PASSED_SHA256_CHAIN` & PIPEDA / Quebec Law-25 digest inspector (seeded demo data only).
- [ ] **`conversion-motion-lab/db10-hero.webp`** _(DB10 Bézier Hero — High Priority)_
  - **Command / URL:** `db-updated\db10` → `npm run dev` (`http://localhost:5173/`)
  - **Viewport / State:** `1600×1000`, `scrollY = 0` (`~2s` post-load settle) showing `THE ICEMAN`, looping `Hero.mp4`, top-right quadratic-Bézier SVG notch, and `DB10 Shop`.
- [ ] **`conversion-motion-lab/nexar-contact-3d.webp`** _(Nexar Dispatch `/contact` R3F 3D Desk — High Priority)_
  - **Command / URL:** `nexar-dispatch` → `npm run dev` (`http://localhost:3000/contact`)
  - **Viewport / State:** `1600×1000` showing emerald-lit R3F 3D Executive Desk (`Computer_Desk.FBX` + procedural props) alongside the clean contact form.
- [ ] **`conversion-motion-lab/lotessa-admin-cms.webp`** _(Lotessa 11-Tab Recharts CMS — High Priority)_
  - **Command / URL:** `Lotessa-updated\lotessa-style-guide` → `npm run dev` (`http://localhost:8080/#/admin-dashboard`)
  - **Viewport / State:** `1600×1000` on `Overview` tab scrolled cleanly onto Recharts Pie/Line/Bar funnel grid (**below Debug card, ZERO patient/waitlist emails or names**).
- [ ] **`conversion-motion-lab/mrdentist-transformations.webp`** _(Mr. Dentist Pinned Before/After Deck — High Priority)_
  - **Command / URL:** `novasmile` → `npm run dev` (`http://localhost:3000/#transformations`)
  - **Viewport / State:** `1600×1000`, `Case 01` pinned card deck with gold `BeforeAfterSlider` at `~48%` and pointer parked off-viewport.

### Mandatory Recaptures & Rename (`3` Files)

- [ ] **`conversion-motion-lab/lotessa-hero.webp`** _(Recapture)_ — Run `lotessa-style-guide` (`http://localhost:8080/#/`) at clean `1600×1000` with scrollbars hidden so `"DOWNLOAD THE APP"` and above-the-fold CTAs are unclipped and legacy store badges are gone.
- [ ] **`conversion-motion-lab/mrdentist-hero.webp`** _(Recapture)_ — Run `novasmile` (`http://localhost:3000/`) at clean edge-to-edge `1600×1000` (remove thick gray letterbox bars & park cursor off-canvas so no stray bubble cursor dot appears over `"CONTACT"`).
- [ ] **`conversion-motion-lab/mrdentist-procedures.webp`** _(Replace & Rename `mrdentist-video.webp`)_ — Run `novasmile` (`http://localhost:3000/#services-suite`) at clean edge-to-edge `1600×1000` framing 2–3 dark-navy `ServicesRowAccordion` rows with `/02 Dental Implants` or `/01 Crowns & Bridges` split-word portal expanded.

### Optional High-Value Polish Captures (`5` Files)

- [ ] **`zentris/viva-live-hud.webp`** — `zentris` (`http://localhost:3000/viva/session`) showing active emerald `ProctorCameraHud` face reticle + iris dots + live Viva question card (clean neutral background).
- [ ] **`integri-ai/landing-3d-ring.webp`** — `Integri-Landing` (`http://localhost:5174/features`) showing the 23-card 3D WebGL feature ring mid-rotation.
- [ ] **`ride-with-pals/strava-leaderboard.webp`** — `Ride-WP-Admin` (`/clubs/:id` Strava Sync Leaderboard tab, zero member PII).
- [ ] **`conversion-motion-lab/db10-journey.webp`** & **`db10-nav.webp`** — Optional clean edge-to-edge `1600×1000` recaptures dropping top/bottom matte letterbox bars.

---

## 3. Raw `60fps` Video Vault Shot Checklist (All 12 Repos → `04-raw-60fps-captures/`)

### Vault 1 — **Zentris** (`04-raw-60fps-captures/zentris/`)

- **Repo:** `C:\Users\Prime\OneDrive\Documents\Office\Compititions Projects\zentris`
- **Start Command:** `npm run dev` → `http://localhost:3000` _(or live `https://zentris-beige.vercel.app`; sign in with demo student account; 4 Golden STEM books pre-seeded)_
- **Logo Export:**
  - [ ] Copy `public/logo.png` & `public/short-logo.png` (or vector-trace clean SVG; do **NOT** hand raw `1.5 MB` raster-wrapped `logo-full.svg`) → `04-raw-60fps-captures/zentris/`
- **Raw `60fps` Clips:**
  - [ ] `zentris-01-forge-whiteboard.mp4` (`Desktop 16:9`, `12–15s` · **Tier 2 Primary + 1A/1B/3**) — `/forge` → select Computer Networks book → prompt Dr. Aris: `"Explain Star Topology and draw the central switch with 5 nodes"` → capture `"Dr. Aris is sketching…"` illuminating ELKjs/RoughJS nodes on beat + smooth canvas pan/zoom.
  - [ ] `zentris-02-dashboard-books.mp4` (`Desktop 16:9`, `8–10s` · `Tier 1A/3`) — `/` Dashboard → smooth scroll from Matte Welcome Hero through Daily Streak/Quests and Golden Study Books Shelf.
  - [ ] `zentris-03-viva-proctor-rubric.mp4` (`Desktop 16:9`, `15–20s` · `Tier 3/1A`) — `/viva/session` (4s emerald `ProctorCameraHud` tracking reticle, calm oral answer on Computer Networks) → `/viva/scorecard` smooth scroll through rubric bars & transcript critique.
  - [ ] `zentris-04-career-risk-budget.mp4` (`Desktop 16:9`, `12–15s` · `Tier 3/1A`) — `/career` → compare `"NUST SEECS — BS Computer Science"` vs `"Virtual University — BS CS"` → drag semester budget (`180,000 PKR`) / scholarship slider showing live 8-factor Risk Matrix & 5-year Recharts curve updates.
  - [ ] `zentris-05-mobile-showcase.mp4` (`Mobile 402×874 DPR=3`, `10–12s` · `Tier 1A`) — `/` → `/forge` → `/career` smooth touch scroll & taps.

---

### Vault 2 — **Integri AI Ecosystem** (`04-raw-60fps-captures/integri-ai/`)

- **3 Local Repos:**
  1. Web Client: `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\integri-updated\integri-web-chatbot` → `npm run dev` (`http://localhost:5173` or live `https://www.integri.app`)
  2. 3D Funnel: `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Integri-Landing` → `npm run dev -- --port 5174` (`http://localhost:5174`, 100% public)
  3. Ops Admin: `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\datta-able-free-react-admin-template` → `npm start -- --port 5175` (`http://localhost:5175`, aggregate/public views ONLY — **ZERO user PII!**)
- **Logo Export:**
  - [ ] Copy `integri-web-chatbot/public/dark-theme-logo.png` & `light-theme-logo.png` (and verify if `datta-able-free-react-admin-template/src/assets/images/logo-white.svg` carries the real Integri mark) → `04-raw-60fps-captures/integri-ai/`
- **Raw `60fps` Clips:**
  - [ ] `integri-01-multichat-stream.mp4` (`Desktop 16:9`, `12–15s` · **Tier 2 Primary + 1A/1B/3**) — `/playground` with 4 columns (`GPT-5.2`, `Claude Haiku 4.5`, `Gemini 3`, `Grok 4`) → type `"Compare WebSockets vs Server-Sent Events for multi-LLM token streaming in 3 concise bullets."` → send → capture all 4 lanes streaming live + clean Light/Dark toggle.
  - [ ] `integri-02-repopacker-voice.mp4` (`Desktop 16:9`, `10–12s` · `Tier 3`) — `ImportCodeModal` → paste public repo `"https://github.com/MuhammmadAwais/camp"` _(or `"https://github.com/MuhammmadAwais/saif-portfolio"`)_ → show `"Packing Logic… → Counting Tokens…"` completing smoothly → quick cut to `/voice` waveform or Light-theme `/imageGen`.
  - [ ] `integri-03-landing-3d-ring.mp4` (`Desktop 16:9`, `10–12s` · `Tier 1A/3`) — `Integri-Landing` `/` hero scroll → `/features` smoothly drag/scroll the **23-card 3D WebGL Feature Ring**.
  - [ ] `integri-04-admin-ops-virtual.mp4` (`Desktop 16:9`, `12–15s` · `Tier 3`) — Ops Admin `/personalization/calibration` (hover bins, click across 5 tabs) → `/system/usage` charts → smooth scroll on virtualized `/blogs` table (**zero user emails/UIDs visible!**).
  - [ ] `integri-05-mobile-chat.mp4` (`Mobile 402×874 DPR=3`, `10s` · `Tier 1A`) — Web Client mobile streaming (`"Summarize today's top AI engineering trends"`) + 29-locale picker + Light/Dark toggle.

---

### Vault 3 — **AutoNexa / Camp** (`04-raw-60fps-captures/autonexa/`)

- **Repo:** `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\camp`
- **Start Command:** `npm run dev` → `http://localhost:3000` _(or live `https://camp-amber.vercel.app`; use seeded demo Seller, Verified Dealer, and Admin accounts from `0007_seed_demo.sql`)_
- **Logo Export:**
  - [ ] Copy `public/logo-clean.png` & `public/logo-mark-tight.png` → `04-raw-60fps-captures/autonexa/`
- **Raw `60fps` Clips:**
  - [ ] `autonexa-01-consumer-vin-bilingual.mp4` (`Desktop 16:9`, `12s` · `Tier 1A/1B/3`) — `/en` Twilight Hero → type synthetic VIN `2HGFC2F59LH504812` + Postal `M5V 3L9` → toggle EN ↔ FR cleanly → smooth scroll across Autumn Editorial Trust Matrix.
  - [ ] `autonexa-02-dealer-sealed-bid.mp4` (`Desktop 16:9`, `12–15s` · **Tier 2 Primary + 1A/3**) — `/en/dealer/inventory` → sort by PostGIS `Distance` (`< 100 km`) → open demo vehicle → open `SealedBidSlip` drawer → enter `36500` CAD (`$36,500`) & submit showing optimistic toast + updated bid counter.
  - [ ] `autonexa-03-seller-admin-audit.mp4` (`Desktop 16:9`, `14–16s` · `Tier 3`) — `/en/seller/dashboard` (5s) → `/en/admin/moderation` dossier queue (5s) → `/en/admin/audit-log` clicking Verify Chain showing green `PASSED_SHA256_CHAIN`.
  - [ ] `autonexa-04-mobile-appraisal.mp4` (`Mobile 402×874 DPR=3`, `10s` · `Tier 1A`) — `/en` VIN appraisal (Postal `H3A 1B9`) + `/en/seller/dashboard` + EN/FR toggle.

---

### Vault 4 — **Ride With Pals** (`04-raw-60fps-captures/ride-with-pals/`)

- **2 Local Repos:**
  1. Web App + Landing: `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Ride-WP` → `npm run dev` (`http://localhost:5173` or live `https://ride-with-pals.vercel.app`)
  2. Admin Portal: `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Ride-WP-Admin` → `npm run dev -- --port 5174` (`http://localhost:5174`, **zero personal member emails/PII!**)
- **Logo Export:**
  - [ ] Copy `Ride-WP-Admin/public/logos/dark-theme-logo.png` & `short-logo.png` → `04-raw-60fps-captures/ride-with-pals/`
- **Raw `60fps` Clips:**
  - [ ] `rwp-01-map-gpx-flow.mp4` (`Desktop 16:9`, `12–14s` · **Tier 2 Primary + 1A/1B**) — Regional Club Map (search `"Mallorca"` or `"Zaragoza"`) → toggle sport filter pills (`Road Cycling` → `Gravel`) → zoom into cluster → open Cornisas Ride GPX polyline & elevation profile.
  - [ ] `rwp-02-admin-stripe-strava.mp4` (`Desktop 16:9`, `10s` · `Tier 1A`) — Dark Admin `/dashboard` hover Google Map dark markers → Club `Strava Sync` Leaderboard toggle (`App Rides` ↔ `Strava Sync`) & Stripe Connect card.
  - [ ] `rwp-03-mobile-discovery.mp4` (`Mobile 402×874 DPR=3`, `10s` · `Tier 1A`) — Mobile Explore Clubs & GPX Ride Detail smooth scroll.

---

### Vault 5 — **Conversion & Motion Lab — 5 High-Converting Pages** (`04-raw-60fps-captures/conversion-motion-lab/`)

- **Logo Exports (All 5 Sites):**
  - [ ] `db10-logo.svg` ← `Office Projects\db-updated\db10\public\images\favicon.svg`
  - [ ] `nexar-logo-colored.png` + `nexar-logo-white.png` ← `Office Projects\nexar-dispatch\public\longForm-colored-logo.png` & `longForm-white-logo.png`
  - [ ] `lotessa-logo.png` ← `Office Projects\Lotessa-updated\lotessa-style-guide\public\lovable-uploads\69f7fc17-c67d-4671-ade7-a76320c0adb8.png`
  - [ ] `mr-dentist-logo.png` ← `Office Projects\novasmile\public\images\brand\mr-dentist-logo.png`
  - [ ] `saif-logo.png` ← `Personal Projects\saif-portflio\public\images\logo.png`

#### 5A. DB10 (`Office Projects\db-updated\db10` → `npm run dev` → `http://localhost:5173`, 100% offline)

- [ ] `db10-01-hero-morph-desktop.mp4` (`Desktop 16:9`, `~6s` · `Tier 1A/1B`) — Hard-reload `/` (`THE ICEMAN` reveal over `Hero.mp4` inside Bézier cutout) → scroll down as white `DB10` morphs center-to-top-left burgundy into staircase stat cards.
- [ ] `db10-02-career-split-desktop.mp4` (`Desktop 16:9`, `~7s` · **Tier 2 Beat #1 + 1A**) — Smooth scroll across `DesktopCareerHighlights` (`JOURNEY → 1988 → 1995 → 1998 → 2004`) showing sticky Arsenal portrait crossfade + floating `Artistic.mp4` PiP.
- [ ] `db10-03-quote-and-nav-desktop.mp4` (`Desktop 16:9`, `~6s` · `Tier 1A`) — Scrub `GiantTextSection` → open `#4C0E12` `NavModal` → toggle `NL → EN` live `i18next`.
- [ ] `db10-04-mobile-journey-402x874.mp4` (`Mobile 402×874`, `~6s` · `Tier 1A`) — Mobile Hero cutout → `MobileCareerHighlights` scrubbed vertical timeline.

#### 5B. Nexar Dispatch (`Office Projects\nexar-dispatch` → `npm run dev` → `http://localhost:3000`, wait `~2s` for `7.7 MB` `road-bg.png`)

- [ ] `nexar-01-hero-spotlight-desktop.mp4` (`Desktop 16:9`, `3–4s` · `Tier 1A`) — `/` hero stagger → diagonal cursor sweep triggering radial `#50C878` spotlight mask.
- [ ] `nexar-02-highway-motionpath-desktop.mp4` (`Desktop 16:9`, `6–8s` · **Tier 2 Beat #2 + 1A/1B**) — Smooth scroll through `RoadJourney` (`400vh`) mid-hairpin as top-down semi auto-rotates across `Smarter Load Matching` → `Always in the Loop` → `Paid On Time`.
- [ ] `nexar-03-services-equipment-rolodex-desktop.mp4` (`Desktop 16:9`, `6–8s` · `Tier 1A`) — `ServicesShowcase` horizontal rail → `ServicesDetail` equipment cards → `ProcessStack` 3D `rotateX` Rolodex.
- [ ] `nexar-04-contact-3d-desk-desktop.mp4` (`Desktop 16:9`, `4–5s` · `Tier 1A`) — `/contact` orbit-drag on emerald-lit R3F 3D Desk + type synthetic brief (`Marcus Vance` / `dispatch@example.com` / `"Operating 3 dry vans on Midwest-Southeast lanes, looking for dedicated dispatch."`, no submit).
- [ ] `nexar-05-mobile-highway-flow.mp4` (`Mobile 402×874`, `5–6s` · `Tier 1A`) — `MobileHero` → `MobileRoadJourney` emerald vertical line fill.

#### 5C. Lotessa (`Office Projects\Lotessa-updated\lotessa-style-guide` → `npm run dev` → `http://localhost:8080/#/`)

- [ ] `lotessa-01-hero-bento-desktop.mp4` (`Desktop 16:9`, `~7s` · **Tier 2 Beat #3 + 1A/1B**) — `/#/` spring hero → `LibrarySection` diagonal hover sweep (`±3°` `useMotionValue` tilt + `#2FB4A5` highlights) → click into GSAP slide-in `ArticleDialog` w/ sticky iPhone tracker.
- [ ] `lotessa-02-recharts-cms-desktop.mp4` (`Desktop 16:9`, `~5s` · `Tier 1A`) — `/#/admin-dashboard` (`Overview` Recharts grid scrolled cleanly below Debug card, **ZERO PII**) → switch to `Hero Content` CMS tab.
- [ ] `lotessa-03-contact-footer-desktop.mp4` (`Desktop 16:9`, `~5s` · `Tier 1A`) — `ContactSection` teal underline input (`Claire Bennett` / `claire.bennett@example.co.uk` / `"Interested in publishing UK clinician guidance in the Lotessa Library."`, no submit) + kinetic footer.
- [ ] `lotessa-04-mobile-flow.mp4` (`Mobile 402×874`, `~6s` · `Tier 1A`) — Mobile hero → teal drawer → stacked Library cards → tap `ArticleDialog`.

#### 5D. Mr. Dentist / NovaSmile (`Office Projects\novasmile` → `npm run dev` → `http://localhost:3000`, or live `https://novasmile-main.vercel.app`)

- [ ] `novasmile-01-hero-to-metrics-desktop.mp4` (`Desktop 16:9`, `5–6s` · `Tier 1A`) — Fresh `/` GSAP hero stagger → Lenis scroll into dark-navy `TrustMetricsSection` & marquee.
- [ ] `novasmile-02-accordion-portal-desktop.mp4` (`Desktop 16:9`, `6–8s` · **Tier 2 Beat #4 + 1A/1B**) — Dark-navy `ServicesRowAccordion` hover sweep across `/01 Crowns & Bridges` → `/02 Dental Implants` → `/08 Porcelain Veneers` showing split-word `260px` photo portals, halo pop & SVG wireframes.
- [ ] `novasmile-03-transformations-slider-desktop.mp4` (`Desktop 16:9`, `7–9s` · `Tier 1A`) — `#transformations` drag gold `BeforeAfterSlider` (`20% → 85% → 50%` w/ `DRAG` blend cursor) → scroll into pinned GSAP card-deck stack.
- [ ] `novasmile-04-booking-modal-desktop.mp4` (`Desktop 16:9`, `5–6s` · `Tier 1A`) — Click `"Book Implant Consultation"` → `BookingModal` (`Tomorrow`, `11:15 AM`, `"Gentle & Anxiety-Free Care"`, `Claire Bennett` / `(210) 555-0148` / `claire.bennett@example.com` → `"Reservation Received"`).
- [ ] `novasmile-05-mobile-flow.mp4` (`Mobile 402×874`, `6–7s` · `Tier 1A`) — Mobile hero → `SmileHookSection` → tap `/01 Crowns & Bridges` → finger-drag `BeforeAfterSlider`.

#### 5E. Saif's Video Editor Portfolio (`https://saiflatif.me/` — **LIVE URL RECOMMENDED** so Edge `@vercel/blob` `/api/video` streams without local Blob token)

- [ ] `saif-01-hero-reel-desktop.mp4` (`Desktop 16:9`, `~7s` · **Tier 2 Beat #5 + 1A/1B**) — Hard reload `https://saiflatif.me/` (dark Lottie preloader wipe → GSAP `WHERE RAW CLIPS BECOMES CINEMATICS` char clip-path reveal) → circular cursor weave repelling 3 metallic shapes → smooth scroll into live auto-playing `16:9` inline showreel.
- [ ] `saif-02-services-work-case-desktop.mp4` (`Desktop 16:9`, `~8s` · `Tier 1A`) — Hover `#section-services` (`01`→`05` sibling dimming `0.2`) → `#section-work` magnetic tilt → click `/work/showreel` → scrub glassmorphic player HUD + hover 3D bento cards.
- [ ] `saif-03-contact-3d-desktop.mp4` (`Desktop 16:9`, `4–5s` · `Tier 1A`) — `/contact` drag Three.js studio desk + type synthetic brief (`Marcus Vance` / `marcus@example.com` / `"60s architectural launch film edit & DaVinci Resolve color grade for Q4 release."`, no submit).
- [ ] `saif-04-mobile-flow.mp4` (`Mobile 402×874`, `~6s` · `Tier 1A`) — Mobile staircase hero → frosted navbar → inline showreel + FAQ accordion + dark fullscreen mobile menu.

---

## 4. Handover Order Summary

1. **Capture all `NEW GAP` & recapture `.webp` screenshots** (Section 2) and drop into `my-portfolio/public/assets/projects/<slug>/` for **Phase `7.2`**.
2. **Capture all Priority Tier 2 + Tier 1A raw `60fps` clips + copy brand logos** (Section 3) into `04-raw-60fps-captures/<slug>/`.
3. **Send Saif:** `docs/references/video-brief-for-saif.md` + `docs/project-dossiers/06-tier3-vo-scripts.md` + Google Drive link to `04-raw-60fps-captures/`.
4. **Record your 3 Voice-Over `.wav`/`.m4a` tracks** (`zentris`, `integri-ai`, `autonexa`) following `06-tier3-vo-scripts.md` for Stage 2.
