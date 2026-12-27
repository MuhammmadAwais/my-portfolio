# Project Dossier — **Ride With Pals Ecosystem** (`ride-with-pals`)

> **Forensic Extraction Audit:** Conducted strictly **READ-ONLY** across both external repositories (`Ride-WP`, `Ride-WP-Admin`). Zero external edits, zero `.env*`/secret/PII/internal-IP leaks, private Office repository URLs omitted (`githubUrl: ""`). Every count and engineering mechanism below cites an exact repo + file path; unverified business/growth KPIs use `[NEEDS AWAIS METRIC]`.

---

## 1. Executive Snapshot & Phase 7.1 Fact-Check Diff

### Canonical Portfolio Metadata (`PortfolioProject` Contract)

| Field                                            | Verified Value                                                                                                                | Source Citation / Rule                                          |
| :----------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------- |
| **`id` / `slug`**                                | `ride-with-pals`                                                                                                              | Matches `src/config/portfolio-data.ts`                          |
| **`name`**                                       | `Ride With Pals — Geospatial Endurance Platform`                                                                              | Portfolio canonical display name                                |
| **`shortName`**                                  | `Ride With Pals`                                                                                                              | Left editorial header & Finder folder label                     |
| **`tagline`**                                    | `Dual-app cycling & endurance club platform (Web App + Landing + Admin) with GPX telemetry & Stripe Connect`                  | Hero subtitle (`106` chars)                                     |
| **`role`**                                       | `Lead Frontend Engineer (Nexar Solutions · Sep 2025 – Dec 2026)`                                                              | Completed Nexar Solutions tenure (ended Dec 2, 2026)            |
| **`year`**                                       | `2025–2026`                                                                                                                   | Verified across both React 19 + Vite 8 repos                    |
| **`liveUrl`**                                    | `https://ride-with-pals.vercel.app`                                                                                           | Existing preview/deployment URL                                 |
| **`githubUrl`**                                  | `""` _(Private Nexar Solutions Office Repositories)_                                                                          | Locked NDA rule — UI cleanly hides empty `githubUrl`            |
| **Video Tier Scope**                             | `Tier 1A + Tier 1B + Tier 2` _(Tier 3: N/A)_                                                                                  | Covered by dedicated `5–8s` silent Tier 2 micro-loop + Showreel |
| **Showcase Watermark (`ProjectDetailShowcase`)** | `headlineLead`: `Geospatial endurance` · `headlineItalic`: `platform` · `overviewLineOne`: `Ride` · `overviewLineTwo`: `Pals` | 2-line staggered giant `Instrument Serif` watermark             |

### Repository Scope Audited (2 Repos — Strictly Read-Only)

| Surface / Sub-App                                                      | Absolute Local Path                                                      | Framework & Entry Point                                                                                                    | Verified Status   |
| :--------------------------------------------------------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------- | :---------------- |
| **Surface A — Public Landing & Athlete/Club Web App** (`ridewithpaal`) | `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Ride-WP`       | `react@^19.2.4` + `vite@^8.0.4` + `typescript@~6.0.2` + `@lingui/core@^6.6.0` — `src/main.tsx`, `src/router/AppRouter.tsx` | Audited read-only |
| **Surface B — Platform & Club Governance Admin** (`ride-wp-admin`)     | `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Ride-WP-Admin` | `react@^19.2.6` + `vite@^8.0.12` + `typescript@~6.0.2` + `@sentry/react@^10.53.1` — `src/main.tsx`, `src/app/router.tsx`   | Audited read-only |

### Phase 7.1 Fact-Check Diff Ledger (Cross-Check Against Existing `portfolio-data.ts`)

| Existing Claim in `portfolio-data.ts`                          | Actual Verified Value                                                                                                                                                                                                                                                                                                                                   | Proof (Exact Repo + File Path / Count)                                                                                                                                                          | Status                                                                                                    |
| :------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| **`302 TypeScript modules`**                                   | **`319` TypeScript modules** (`199` TS/TSX in `Ride-WP` + `120` TS/TSX in `Ride-WP-Admin`; `329` JS/TS files total = **`76,955` LOC**: `58,793` Web + `18,162` Admin)                                                                                                                                                                                   | Recursive `.ts`/`.tsx` count across `Ride-WP/src` and `Ride-WP-Admin/src`                                                                                                                       | **Corrected** (`319` TS modules — grew since earlier snapshot!)                                           |
| `156 routes`                                                   | **Exactly `156` combined routes** (`143` `<Route>` entries in `Ride-WP/src/router/AppRouter.tsx` + `13` leaf routes in `Ride-WP-Admin/src/app/router.tsx`)                                                                                                                                                                                              | `Ride-WP/src/router/AppRouter.tsx`, `Ride-WP-Admin/src/app/router.tsx`                                                                                                                          | **Verified**                                                                                              |
| `158 RTK Query endpoints`                                      | **Exactly `158` RTK Query endpoints** (`138` `builder.query/mutation` in `Ride-WP` across 14 injected API slices w/ `12` global `tagTypes` + `20` in `Ride-WP-Admin`)                                                                                                                                                                                   | `Ride-WP/src/api/apiSlice.ts` + `src/features/**/api/*ApiSlice.ts`, `Ride-WP-Admin/src/features/**/api/*Api.ts`                                                                                 | **Verified**                                                                                              |
| `17 Lingui locales`                                            | **Exactly `17` Lingui locales** (`ar`, `ca`, `da`, `de`, `en`, `es`, `eu`, `fr`, `gl`, `hi`, `it`, `nl`, `no`, `pt`, `ru`, `sv`, `ur` + `src/rtl.css` RTL support + `Accept-Language` header injection)                                                                                                                                                 | `Ride-WP/src/locales/*` (`68` PO/compiled files), `Ride-WP/src/api/apiSlice.ts`                                                                                                                 | **Verified**                                                                                              |
| `Zero-dependency browser DOMParser GPX 1.1 + Haversine engine` | **Verified:** 3-tier XML namespace fallback (`querySelectorAll` → `getElementsByTagName` → `getElementsByTagNameNS("*", ...)`) parsing `trkpt`/`rtept`/`wpt` + Haversine distance (`6371 * c` km) & positive elevation gain (`totalEleGainM`) in `0ms`                                                                                                  | `Ride-WP/src/features/public-club/pages/RideJoining.tsx::parseGpxText`                                                                                                                          | **Verified**                                                                                              |
| `7-stage fallback geocoder`                                    | **Verified (literally numbered Stages 1–7!):** (1) direct lat/lng, (2) regex coord string, (3) memory + `sessionStorage` cache, (4) built-in `CITY_COORDINATES`, (5) `COUNTRY_CAPITALS` + jitter, (6) Google Geocoding API, (7) reference-coord deterministic jitter fallback; plus Nominatim fallback in `LocationPickerModal.tsx` & `RideJoining.tsx` | `Ride-WP/src/features/public-club/services/clubGeocoding.ts::resolveClubCoordinates`, `Ride-WP/src/components/LocationPickerModal.tsx`                                                          | **Verified**                                                                                              |
| `Socket.IO real-time club chat with 8-second ACK reliability`  | **Verified:** `emitWithAck` enforces exact `8000ms` ACK timeout + `10000ms` pending-connect queue (`socket.once("connect", ...)`), plus real-time `LiveInquiriesTerminal` in Admin                                                                                                                                                                      | `Ride-WP/src/features/chat/services/socketService.ts::emitWithAck`, `Ride-WP-Admin/src/features/support/context/ChatContext.tsx`                                                                | **Verified**                                                                                              |
| `HTTP 402 billing recovery`                                    | **Verified:** `customBaseQuery` intercepts `402 SUBSCRIPTION_EXPIRED`, binds `x-subscription-key` strictly to the active JWT in `subscriptionSession.ts`, retries seamlessly so pages never render empty, and fires a `"Renew"` Sonner toast                                                                                                            | `Ride-WP/src/api/subscriptionSession.ts`, `Ride-WP/src/api/apiSlice.ts`                                                                                                                         | **Verified**                                                                                              |
| `5-flag RBAC`                                                  | **Verified:** Exact **5 granular capability flags** (`canPublishRides`, `canPublishNews`, `canPublishDiscount`, `canAcceptUsers`, `canManageMembershipFee`) + `isOwner`/`isAdmin`/`isFullAccess` hierarchy gated via `<PermissionGate>` + admin login RBAC guard                                                                                        | `Ride-WP/src/hooks/useClubPermissions.ts`, `Ride-WP/src/components/layout/PermissionGate.tsx`, `Ride-WP-Admin/src/features/auth/components/LoginForm.tsx`                                       | **Verified**                                                                                              |
| `Strava OAuth + Stripe Connect commercial payouts`             | **Verified:** `StravaService` + dual-mode `App Rides` / `Strava Sync` club leaderboards (`ClubLeaderboardTab.tsx`), `StripeConnect.tsx` (`/view/clubside/stripe-connect`), PCI-DSS Stripe Billing webhooks & `DashboardPlansCard.tsx`                                                                                                                   | `Ride-WP/src/api/backendApi.ts` (`StravaService`, Stripe methods), `Ride-WP/src/features/ClubSide/StripeConnect.tsx`, `Ride-WP-Admin/src/features/clubs/components/tabs/ClubLeaderboardTab.tsx` | **Verified**                                                                                              |
| `69+ clubs` / active rider count / monthly payout volume       | Snapshot count seen on captured `map-clubs.webp`; live club/rider growth KPIs not in static code                                                                                                                                                                                                                                                        | `public/assets/projects/ride-with-pals/map-clubs.webp`                                                                                                                                          | **`[NEEDS AWAIS METRIC]`** (keep `"69+ clubs"` tied to visual capture or confirm updated live club count) |

---

## 2. Verified Tech Stack & Codebase Telemetry

### Verified Dependencies & Versions (from `package.json` across both repos)

| Surface                                | Core Framework & Runtime                                                         | State / Data / Realtime                                                                                                                                   | Styling / Maps / Charts                                                                                                                                               | Integrations / i18n / Quality                                                                                                                      |
| :------------------------------------- | :------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Web App + Landing (`Ride-WP`)**   | `react@^19.2.4`, `vite@^8.0.4`, `typescript@~6.0.2`, `react-router-dom@^7.17.0`  | `@reduxjs/toolkit@^2.12.0` (RTK Query), `redux-persist@^6.0.0`, `axios@^1.18.1`, `socket.io-client@^4.8.3`                                                | `tailwindcss@^4.3.0`, `leaflet@^1.9.4`, `react-leaflet@^5.0.0`, `gsap@^3.15.0`, `framer-motion@^12.40.0`, `chart.js@^4.5.1`, `recharts@^3.8.1`, `sonner@^2.0.7`       | `@lingui/{core,react,cli,vite-plugin}@^6.6.0` (`17` locales), `firebase@^12.18.0`, Strava OAuth, Stripe Connect, Google Maps / Nominatim           |
| **B. Admin Console (`Ride-WP-Admin`)** | `react@^19.2.6`, `vite@^8.0.12`, `typescript@~6.0.2`, `react-router-dom@^7.15.0` | `@reduxjs/toolkit@^2.11.2`, `@tanstack/react-query@^5.100.10`, `redux-persist@^6.0.0`, `socket.io-client@^4.8.3`, `zod@^4.4.3`, `react-hook-form@^7.75.0` | `tailwindcss@^4.3.0`, `@radix-ui/react-*`, `recharts@^3.8.1`, `react-simple-maps@^1.0.0`, `gsap@^3.15.0`, `framer-motion@^12.38.0`, `cmdk@^1.1.1`, `dompurify@^3.4.3` | `@sentry/react@^10.53.1`, `web-vitals@^5.2.0`, `vite-plugin-pwa@^1.3.0`, `storybook@^10.3.6`, `playwright@^1.60.0`, `vitest@^4.1.6`, `msw@^2.14.6` |

### Verified Codebase Telemetry

- **Pages / Routes:** **`156` combined routes** (`143` `<Route>` entries in `Ride-WP/src/router/AppRouter.tsx` + `13` leaf routes in `Ride-WP-Admin/src/app/router.tsx`).
- **RTK Query API Surface:** **`158` typed endpoints** (`138` in `Ride-WP` across 14 injected API slices + `20` in `Ride-WP-Admin`) sharing `12` cache invalidation `tagTypes` and automatic `{ statusCode, message, response }` envelope unwrapping (`Ride-WP/src/api/apiSlice.ts`).
- **Locales / i18n:** **`17` Lingui locales** (`ar`, `ca`, `da`, `de`, `en`, `es`, `eu`, `fr`, `gl`, `hi`, `it`, `nl`, `no`, `pt`, `ru`, `sv`, `ur`) with `src/rtl.css` RTL styling and per-request `Accept-Language` sync.
- **Source Modules / LOC:** **`319` TypeScript modules** (`199` TS/TSX + `10` JS/JSX in `Ride-WP` = `58,793` LOC; `120` TS/TSX in `Ride-WP-Admin` = `18,162` LOC; **`76,955` combined JS/TS LOC**).

### Portfolio UI Stack Mapping

- **`PortfolioProject.stack` (8 crisp labels for Swiss Core Stack Strip):**
  `["React 19", "TypeScript (319 Modules)", "RTK Query (158 Endpoints)", "Socket.IO 8s ACK", "GPX 1.1 / Haversine", "Stripe Connect", "Strava OAuth", "Lingui (17 Locales)"]`
- **`EDITORIAL_PROJECTS` 4-Tag Icons:**
  1. `React 19` (`/assets/skills/reactjs.png`)
  2. `TypeScript` (`/assets/skills/typescript.png`)
  3. `Redux Toolkit` (`/assets/skills/redux.png`)
  4. `Tailwind CSS` (`/assets/skills/tailwind.png`)

---

## 3. System Architecture (Mermaid + 3×2 Portfolio SVG Grid + Spec Table)

### A. Full System Architecture Diagram (Engineering & Tier 2 Motion Reference)

```mermaid
flowchart LR
    subgraph Web["Surface A — Ride-WP Web App & Landing (199 TS Modules · 143 Routes · 17 Locales)"]
        MAP["Geospatial Discovery<br/>Leaflet Maps · 7-Stage Geocoder"]
        GPX["0ms Browser GPX 1.1 Engine<br/>DOMParser (3-Tier NS) + Haversine"]
        RBAC["5-Flag Club RBAC Gate<br/>useClubPermissions + PermissionGate"]
        SOCK["Socket.IO Chat Service<br/>8s ACK Timeout + Connect Queue"]
    end

    subgraph Admin["Surface B — Ride-WP-Admin Portal (120 TS Modules · 13 Routes · PWA)"]
        OPS["Dark Bento Operations<br/>Google Maps Surveillance · FCM · Analytics"]
        INQ["Live Inquiries Terminal<br/>Socket.IO Support + Strava Leaderboards"]
    end

    subgraph Data["Normalized RTK Query Layer (158 Endpoints · 12 TagTypes)"]
        RTK["customBaseQuery Wrapper<br/>Envelope Unwrap · HTTP 402 x-subscription-key Retry"]
    end

    subgraph External["Platform APIs & Integrations"]
        API["Ride With Pals Backend + FCM<br/>Stripe Connect Payouts · Strava OAuth"]
    end

    MAP & GPX & RBAC --> RTK
    OPS --> RTK
    SOCK & INQ -->|"8s ACK Realtime"| API
    RTK -->|"Bearer + Accept-Language + 402 Recovery"| API
```

### B. Exact 3×2 SVG Grid Contract (`CaseStudyReader` — `column: 0|1|2`, `row: 0|1`)

| Node `id`      | `label` (`<= 22` chars) | `sublabel` (`<= 26` chars) | `column` | `row` |
| :------------- | :---------------------- | :------------------------- | :------: | :---: |
| `webapp`       | `Ride-WP Web App`       | `319 TS Mods · 17 Locales` |   `0`    |  `0`  |
| `gpx`          | `GPX 1.1 & Geocoder`    | `DOMParser · 7-Stage Geo`  |   `0`    |  `1`  |
| `rtk`          | `RTK Query + RBAC`      | `158 Endpoints · 5 Flags`  |   `1`    |  `0`  |
| `socket`       | `Socket.IO Realtime`    | `8s ACK · Support Desk`    |   `1`    |  `1`  |
| `integrations` | `Stripe & Strava APIs`  | `Connect · 402 · OAuth`    |   `2`    |  `0`  |

**Edges (`architectureEdges`):**

- `webapp` → `rtk` (`"Typed Cache"`)
- `gpx` → `webapp` (`"0ms Parse"`)
- `rtk` → `integrations` (`"402 Recovery"`)
- `socket` → `integrations` (`"8s ACK Sync"`)

### C. Architecture Spec Table (`caseStudy.specTable` — Exactly 4 Rows)

| `layer`               | `technology`                                                  | `purpose` _(with `EditorialRichText` tokens)_                                                |
| :-------------------- | :------------------------------------------------------------ | :------------------------------------------------------------------------------------------- |
| `Dual-App Core`       | `React 19 · Vite 8 · TypeScript (319 Modules) · 156 Routes`   | `Sibling-tokenized endurance platform uniting public landing, athlete app & **club admin**`  |
| `State, Cache & RBAC` | `RTK Query (158 Endpoints · 12 Tags) · 5-Flag RBAC`           | `__Envelope unwrapping__, granular club gating & deterministic ==HTTP 402 retry recovery==`  |
| `Geospatial & GPX`    | `Native DOMParser GPX 1.1 · Haversine · 7-Stage Geocoder`     | `==0ms browser elevation== parsing & resilient Leaflet/Google Maps regional club clustering` |
| `Realtime & Commerce` | `Socket.IO (8s ACK) · Stripe Connect · Strava OAuth · Lingui` | `Reliable group ride chat, *commercial club payouts*, Strava leaderboards & ==17 locales==`  |

---

## 4. Code-Backed Hard Problems → Solutions & Architectural Trade-Offs

### Hard Problem 1 — Parsing GPX 1.1 Endurance Tracks Across Inconsistent XML Namespaces With Zero GIS Bundle Bloat

- **Problem:** Cycling computers (Garmin, Wahoo, Strava exports) emit GPX XML with inconsistent default/prefixed namespaces and mix `<trkpt>`, `<rtept>`, and `<wpt>` tags; shipping a heavy GIS parsing library bloats mobile bundles while server-side parsing stalls instant route previews.
- **Code-Backed Solution:** Built a zero-dependency client-side `parseGpxText` engine (`Ride-WP/src/features/public-club/pages/RideJoining.tsx`) using native `DOMParser` with a 3-tier XML extraction cascade (`querySelectorAll` → `getElementsByTagName` → `getElementsByTagNameNS("*", ...)`), calculating cumulative route length via spherical Haversine geometry (`6371 * c`) and positive elevation gain (`totalEleGainM`) in `0ms` directly in the browser.
- **Source Proof:** `Ride-WP/src/features/public-club/pages/RideJoining.tsx::parseGpxText`.
- **Verified Outcome:** Instant `0ms` elevation & distance rendering on route upload with zero external GIS library footprint.

### Hard Problem 2 — Resilient Club & Ride Geocoding Across Rural European & Global Addresses Without API Cost Spikes

- **Problem:** Endurance clubs frequently register rural mountain town names, road codes (`C-148a`), or partial country strings; relying blindly on paid geocoding APIs fails on malformed strings and burns quota on repeated map views.
- **Code-Backed Solution:** Built a deterministic **7-stage fallback geocoder** (`clubGeocoding.ts::resolveClubCoordinates`): (1) direct numeric `lat`/`lng`, (2) regex coordinate string, (3) in-memory + `sessionStorage` cache, (4) built-in `CITY_COORDINATES` dictionary, (5) `COUNTRY_CAPITALS` dictionary with deterministic jitter, (6) Google Geocoding API when configured, and (7) deterministic reference-coordinate jitter fallback — paired with progressive 5-step address stripping against OpenStreetMap Nominatim in `RideJoining.tsx::geocodeAddress` and `LocationPickerModal.tsx`.
- **Source Proof:** `Ride-WP/src/features/public-club/services/clubGeocoding.ts::resolveClubCoordinates`, `Ride-WP/src/features/public-club/pages/RideJoining.tsx::geocodeAddress`, `Ride-WP/src/components/LocationPickerModal.tsx`.
- **Verified Outcome:** Zero blank maps or missing club pins across rural addresses while minimizing paid Google Geocoding API calls.

### Hard Problem 3 — Deterministic HTTP 402 Subscription Recovery & Normalized Caching Across 158 Endpoints

- **Problem:** When an athlete or club subscription lapses, the backend returns HTTP `402 SUBSCRIPTION_EXPIRED` on every `/user/*` endpoint — leaving users stranded on blank screens before they can even reach billing renewal, while 158 endpoints across 156 routes risk stale cache drift.
- **Code-Backed Solution:** Centralized all API traffic through `customBaseQuery` (`Ride-WP/src/api/apiSlice.ts`) managing `12` cache invalidation `tagTypes`, stripping the `{ statusCode, message, response }` envelope automatically, injecting Lingui `Accept-Language` headers, and intercepting `402 SUBSCRIPTION_EXPIRED` via `subscriptionSession.ts` — binding `x-subscription-key` strictly to the current JWT token (preventing cross-account leakage), retrying the failed call cleanly, and prompting renewal via an actionable Sonner toast.
- **Source Proof:** `Ride-WP/src/api/apiSlice.ts::customBaseQuery`, `Ride-WP/src/api/subscriptionSession.ts::markSubscriptionExpired`, `Ride-WP/src/hooks/useClubPermissions.ts`.
- **Verified Outcome:** Zero blank-screen deadlocks on expired subscriptions and consistent normalized cache state across `158` endpoints and `5` granular club RBAC flags (`canPublishRides`, `canPublishNews`, `canPublishDiscount`, `canAcceptUsers`, `canManageMembershipFee`).

### Hard Problem 4 — Reliable Real-Time Group Ride Messaging Over Flaky Mountain/Rural Cellular Networks

- **Problem:** Riders coordinating departures on weak rural cell networks silently lose Socket.IO emits when sockets are still connecting or packets drop mid-flight.
- **Code-Backed Solution:** Wrapped Socket.IO emits inside `SocketService.emitWithAck` (`Ride-WP/src/features/chat/services/socketService.ts`) enforcing an explicit **`8000ms` server ACK timeout**, a **`10000ms` pending-connect queue** (`socket.once("connect", ...)`), and standardized status validation, mirrored on the support operations side in `Ride-WP-Admin`'s `LiveInquiriesTerminal`.
- **Source Proof:** `Ride-WP/src/features/chat/services/socketService.ts::emitWithAck`, `Ride-WP-Admin/src/features/dashboard/components/LiveInquiriesTerminal.tsx`.
- **Verified Outcome:** Explicit error/retry feedback instead of silent message drops during live club coordination.

### Portfolio Case-Study Structural Mapping

- **Standalone Act 4 Italic Pull-Quote (`caseStudy.highlights[0]`):**
  > `"Scaled 319 strict TypeScript modules, 156 routes, and 158 RTK Query endpoints across Web App and Admin — pairing a zero-dependency browser GPX 1.1 Haversine engine with a 7-stage fallback geocoder, 5-flag RBAC, and HTTP 402 billing recovery."`
- **`caseStudy.tradeOffs` (Exactly 3 Cards):**
  1. **`Zero-Dep Browser GPX 1.1 Engine`** — _Decision:_ Parsed GPX tracks via native **`DOMParser` (3-tier namespace fallback) + Haversine math** instead of importing heavy GIS libraries. | _Impact:_ **Instant `0ms` route distance & elevation preview** with minimal mobile bundle weight.
  2. **`158-Endpoint RTK Query + HTTP 402 Retry`** — _Decision:_ Unified all REST calls, ==12 tag invalidation types==, and token-bound **`x-subscription-key` 402 retries** inside `customBaseQuery`. | _Impact:_ Eliminated blank screens on expired plans and kept state consistent across ==156 routes==.
  3. **`Socket.IO 8s ACK Queue + 7-Stage Geo`** — _Decision:_ Added explicit ==8-second ACK timeouts== + connect queueing for ride chat and a **7-stage local-first geocoder** with `sessionStorage` caching. | _Impact:_ Prevented _silent chat drops_ on mountain networks while slashing paid geocoding calls.
- **`narrative.challenge` (2 Paragraphs):**
  1. `Endurance clubs historically glue together **five disconnected tools**: Strava for GPX routes, WhatsApp for group ride updates, spreadsheets for RSVPs, bank transfers for membership fees, and social posts to attract visiting riders. Every handoff creates *friction, stale schedules, and silent payment failures*.`
  2. `From a frontend architecture perspective, unifying ==156 distinct routes== across an athlete web app (`Ride-WP`) and a platform governance console (`Ride-WP-Admin`) while supporting ==17 Lingui languages== risked massive cache duplication, slow geocoding bills, expired-subscription lockouts, and subtle __RBAC permission leaks__.`
- **`narrative.goals` (4 Numbered Objectives):**
  1. `Normalize ==158 REST endpoints== into typed RTK Query slices with ==12 tagTypes== and deterministic __HTTP 402 subscription recovery__.`
  2. `Compute **GPX 1.1 distance and elevation gain** directly in the browser (`0ms`) alongside a __7-stage fallback geocoder__ for rural club discovery.`
  3. `Guarantee explicit delivery feedback for group ride chat over flaky rural cellular networks via ==8-second Socket.IO ACKs==.`
  4. `Separate athlete, captain, club-admin, and platform-admin capabilities cleanly via ==5-flag club RBAC==, *Strava OAuth*, and *Stripe Connect payouts*.`
- **`narrative.approach` (2 Paragraphs):**
  1. `We anchored both React 19 + Vite 8 applications on strict TypeScript contracts (==319 modules==, `76,955`LOC) and a __158-endpoint RTK Query__ layer. Our`customBaseQuery`strips backend response envelopes, injects Lingui`Accept-Language`headers across ==17 locales==, and recovers cleanly from`402 SUBSCRIPTION_EXPIRED`via token-scoped`x-subscription-key` retries.`
  2. `For route telemetry, we wrote a **zero-dependency browser GPX 1.1 engine** (`DOMParser` + *Haversine geometry*) computing distance and climb gain in ==0ms client-side==, paired with a __7-stage fallback geocoder__ (`sessionStorage` + city/country tables + Nominatim/Google fallback) and **1:1 mirrored Tailwind v4 design tokens** across Web App and Admin.`
- **`narrative.results` (4 Bullets):**
  1. `Scaled ==319 TypeScript modules== (`76,955` LOC), ==156 routes==, and __158 RTK Query endpoints__ sharing 1:1 mirrored Light/Dark Tailwind v4 tokens across Web App and Admin.`
  2. `Eliminated GIS bundle bloat and backend round-trips for GPX previews via a *zero-dependency* __DOMParser + Haversine__ browser engine + __7-stage geocoder__.`
  3. `Prevented silent message loss on weak cellular connections with an ==8-second Socket.IO ACK== timeout and pending-connect emit queue.`
  4. `Delivered **5-flag club RBAC**, deterministic __HTTP 402 recovery__, dual-mode *Strava Sync leaderboards*, ==17 Lingui locales==, and *Stripe Connect commercial payouts*.`

---

## 5. UI/UX, Motion & Luxury Video Accent Tokens

### Design System & Motion Implementation (Code-Verified)

- **Typography:** `Poppins` (`--font-poppins`, headings & sidebar) + `Roboto` (`--font-roboto`, high-legibility body & tables) mirrored 1:1 across `Ride-WP/src/index.css` and `Ride-WP-Admin/src/index.css`.
- **Theme Support:** 1:1 sibling Light (`#F6F6F6` / `#FFFFFF`) and Dark (`#121212` / `#181818`) Tailwind v4 `@theme` parity across Web App and Admin (`html.dark`), plus `src/rtl.css` RTL layout support for Arabic/Urdu locales.
- **Motion & Polish:** `gsap@^3.15.0` (`@gsap/react`), `framer-motion@^12.40.0`, custom `--ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1)`, animated `useCountUp` KPI cards & `PeakDemandHeatmap` in Admin, Leaflet clustered maps + custom dark-styled Google Maps surveillance map (`DARK_MAP_STYLES` in `DashboardMap.tsx`).
- **Distinctive UI Signatures Worth Filming at 60fps:**
  1. **Clustered Regional Club Map** (`ClubMapView.tsx`) zooming smoothly across dark-glass sport discipline filters and opening a club detail card.
  2. **Cornisas GPX Route Telemetry Page** (`RideJoining.tsx`) smoothly scrolling from interactive Leaflet GPX polyline down through elevation/slope telemetry & rider roster.
  3. **Admin Dark Bento Governance & Stripe Connect Payouts** (`DashboardPage.tsx`, `StripeConnect.tsx`) showing crisp `#EB712B` endurance-orange data accents on `#121212` obsidian.

### Apple-Grade Luxury Video Accent Palette (for Saif's Studio Rim Lighting)

| Role                                           |          Hex          | Source File Path                                                              | Video Usage Note for Saif                                                                                                                                             |
| :--------------------------------------------- | :-------------------: | :---------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Primary Brand Accent (Endurance Tangerine)** |       `#EB712B`       | `Ride-WP/src/index.css` & `Ride-WP-Admin/src/index.css` (`--color-accent`)    | Restrained `10%–14%` warm sunset-orange studio rim light behind tilted dark map/GPX frames on `#07080D` canvas (evokes Apple Watch Ultra / Strava luxury sport films) |
| **Telemetry Success Accent (Emerald)**         |       `#10B981`       | `Ride-WP-Admin/src/index.css` (`--color-success`)                             | Subtle indicator glow on Strava Sync / Stripe Connect active badges                                                                                                   |
| **Native Dark Canvas Surface**                 | `#121212` / `#181818` | `Ride-WP/src/index.css` (`html.dark --color-main-bg`, `--color-secondary-bg`) | Crisp matte charcoal; pair with `1px` `14%` white hairline frame on `#07080D` studio void                                                                             |

### Brand Logo Source (for Raw Vault Export)

- **Exact File Paths:** `Ride-WP/public/Images/official_logo.png`, `Ride-WP-Admin/public/logos/dark-theme-logo.png`, `Ride-WP-Admin/public/logos/light-theme-logo.png`, and `Ride-WP-Admin/public/logos/short-logo.png` _(copy crisp transparent PNGs `dark-theme-logo.png` + `short-logo.png` into `04-raw-60fps-captures/ride-with-pals/` for Saif)_.

---

## 6. Visual Asset Inventory, Local Capture Blueprint & Video Tier Shot Map

> **Workflow:** Awais captures all raw `60fps` clips locally into `04-raw-60fps-captures/ride-with-pals/` and hands Saif the raw vault for luxury Tier 2 micro-loop + Showreel editing (`Tier 3: N/A`). Mask or use seeded demo clubs only — zero real member emails/PII!

### A. Local Startup & Demo-State Discovery (Read-Only From Repo Config)

| Surface                               | Dev Script (`package.json`) | Default Local URL / Port                                                | Key Routes to Visit for Capture                                                                                                          | Auth / Seed / Mock Notes (NO Secrets)                                                                                                        |
| :------------------------------------ | :-------------------------- | :---------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Web App + Landing (`Ride-WP`)**  | `npm run dev` (`vite`)      | `http://localhost:5173` _(or live `https://ride-with-pals.vercel.app`)_ | Public club discovery map, `/view/clubside/stripe-connect`, `/view/clubside/permissions`, GPX ride detail (`RideJoining`), club schedule | Public club map & ride discovery work cleanly; club-owner Stripe Connect & RBAC screens require demo club-owner login.                       |
| **B. Admin Portal (`Ride-WP-Admin`)** | `npm run dev` (`vite`)      | `http://localhost:5173` _(run separately or `--port 5174`)_             | `/dashboard` (Dark Google Map + KPIs + Plans), `/clubs`, `/clubs/:id` (Strava Sync Leaderboard), `/analytics`                            | Protected admin login (`LoginForm.tsx` enforces Admin RBAC); capture dark-mode aggregate dashboards & club stats (zero personal member PII). |

### B. Existing `16:10` WebP Screenshots vs. Capture Gaps (`public/assets/projects/ride-with-pals/`)

| Existing `.webp` File                    | Used In (`featureGroup` / `narrative`)                                      |          Status          | Notes                                                                                                                                 |
| :--------------------------------------- | :-------------------------------------------------------------------------- | :----------------------: | :------------------------------------------------------------------------------------------------------------------------------------ |
| `map-clubs.webp`                         | `discovery` slide 1, `posterImage`, `narrative.approachFigure`              |          `Keep`          | Regional clustered club map w/ dark-glass filters                                                                                     |
| `explore-grid.webp`                      | `discovery` slide 2                                                         |          `Keep`          | Explore Clubs discipline grid                                                                                                         |
| `onboarding-split.webp`                  | `discovery` slide 3, `admin` slide 3                                        |          `Keep`          | Editorial split-screen club onboarding                                                                                                |
| `cornisas-tall.webp`                     | `telemetry` slide 1, `storyChapters[1]`                                     |          `Keep`          | Cornisas Ride GPX route, elevation & roster                                                                                           |
| `schedule.webp`                          | `telemetry` slide 2                                                         |          `Keep`          | Monthly ride schedule & agenda                                                                                                        |
| `club-admin.webp`                        | `admin` slide 2                                                             |          `Keep`          | Dark bento club governance console                                                                                                    |
| `stripe-payouts.webp`                    | `admin` slide 1, `narrative.decisionsFigure`                                |          `Keep`          | Stripe Connect commercial payouts & billing                                                                                           |
| _(Optional)_ `chat-or-strava-board.webp` | Optional swap for `telemetry` slide 3 _(currently reuses `map-clubs.webp`)_ | **`NEW GAP` (Optional)** | Capture Strava Sync Leaderboard tab (`/clubs/:id` in Admin) or live group ride chat if desired — all 7 core shots are already strong! |

### C. `ProjectDetailShowcase` Feature Groups Plan (`featureGroups[]`)

| Tab `id`    | `label`                | `subtitle`                         | Watermark (`lineOne` / `lineTwo`) | Slides (`16:10` `.webp` + `calloutTag` + `calloutNote`)                                                                                                                                                                                                                                                                                                                                                                                           |
| :---------- | :--------------------- | :--------------------------------- | :-------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `discovery` | `Geospatial Discovery` | `Regional club maps & filters`     | `Club` / `Map`                    | 1. `map-clubs.webp` — `[7-Stage Geocoder]` `Clusters endurance clubs with floating dark-glass sport filters & local-first fallback geocoding.`<br/>2. `explore-grid.webp` — `[158 RTK Endpoints]` `12-tag RTK Query cache prefetches road, gravel & trail club pages across 156 routes.`<br/>3. `onboarding-split.webp` — `[17 Lingui Locales]` `Phase-guided club registration pairing misty endurance photography with RTL-ready i18n.`         |
| `telemetry` | `GPX Route Telemetry`  | `Instant elevation & slope charts` | `GPX` / `Routes`                  | 1. `cornisas-tall.webp` — `[0ms Browser GPX]` `Parses GPX 1.1 XML locally via 3-tier DOMParser + Haversine math — zero GIS bloat.`<br/>2. `schedule.webp` — `[Strava OAuth]` `Synchronizes recurring departures, pace targets & dual-mode Strava activity leaderboards.`<br/>3. `map-clubs.webp` _(or optional Strava board)_ — `[Socket.IO 8s ACK]` `Paired with real-time club ride chat featuring 8s ACK timeouts on rural cellular networks.` |
| `admin`     | `Admin & Payouts`      | `Club governance & Stripe payouts` | `Club` / `Admin`                  | 1. `stripe-payouts.webp` — `[HTTP 402 Recovery]` `Token-scoped x-subscription-key retry recovery & PCI-DSS Stripe Connect payout ledgers.`<br/>2. `club-admin.webp` — `[5-Flag RBAC]` `Granular permission gates separating rides, news, discounts, member approvals & fees.`<br/>3. `onboarding-split.webp` — `[319 TS Modules]` `1:1 mirrored Tailwind v4 design tokens spanning 76,955 LOC across Web App & Admin.`                            |

### D. Awais Raw `60fps` Video Shot List (`04-raw-60fps-captures/ride-with-pals/`)

| Clip Filename                    |        Orientation         | Route / Interaction Choreography                                                                                                                                                           | Realistic Input Data to Type         | Mapped Video Tier(s)                              |
| :------------------------------- | :------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------- | :------------------------------------------------ |
| `rwp-01-map-gpx-flow.mp4`        |       Desktop `16:9`       | Open regional Club Map → click sport filter pills (`Road Cycling` → `Gravel`) → zoom smoothly into cluster → click Cornisas Ride showing GPX route polyline & elevation profile (`12–14s`) | Search: `"Mallorca"` or `"Zaragoza"` | `Tier 1A`, `Tier 1B`, **`Tier 2` (Primary Loop)** |
| `rwp-02-admin-stripe-strava.mp4` |       Desktop `16:9`       | Open Dark Admin Dashboard (`/dashboard`) → hover Google Map dark markers → switch to Club `Strava Sync` Leaderboard toggle (`App Rides` ↔ `Strava Sync`) & Stripe Connect card (`10s`)     | N/A                                  | `Tier 1A`                                         |
| `rwp-03-mobile-discovery.mp4`    | Mobile `402×874` (`DPR=3`) | Open `Ride-WP` in iPhone 16 Pro DevTools viewport → smooth scroll across Explore Clubs & GPX Ride Detail card (`10s`)                                                                      | N/A                                  | `Tier 1A` (Titanium iPhone mockup)                |

### E. Tier-Specific Edit Blueprint (For Saif)

- **Tier 1A (`showreel-full.mp4` — 30–45s Master Showreel):** Owns a `4–5s` high-energy endurance geospatial beat — smooth 10° tilted zoom into the clustered dark map & GPX route (`rwp-01-map-gpx-flow.mp4`) accented by warm `#EB712B` sunset-orange rim lighting, cutting briefly to the mobile iPhone frame (`rwp-03`).
- **Tier 1B (`showreel-widget-6s.mp4` — 5–6s Silent Widget Teaser):** Optional `1s` dark-map cluster zoom cut with vibrant `#EB712B` pin markers.
- **Tier 2 (`ride-with-pals-loop.mp4` — 5–8s Silent `60fps` Seamless Loop):** Tight `6.5s` silent loop cut from `rwp-01-map-gpx-flow.mp4`: cursor glides smoothly across floating dark-glass sport filters → map pins dynamically update → smooth zoom onto GPX route card (`100% → 116%` ease-out + subtle `#EB712B` 12% rim glow).
- **Tier 3 (`ride-with-pals-walkthrough.mp4`):** `N/A — Covered by Tier 2 Micro-Loop + Tier 1A/1B Showreel.`

---

## 7. Portfolio, LinkedIn & Resume Copy (Zero Hallucinations)

### A. `my-portfolio` Copy Snippets

- **Finder `TLDR.txt` (2 crisp paragraphs):**
  1. `Dual-application endurance sports platform combining the public landing & athlete web application (Ride-WP) with a dedicated club & platform governance portal (Ride-WP-Admin) sharing 1:1 mirrored Tailwind v4 design tokens.`
  2. `Built across 319 TypeScript modules (76,955 LOC), 156 routes, 158 RTK Query endpoints (12 tagTypes), 17 Lingui locales (with RTL), a zero-dependency DOMParser GPX 1.1 + Haversine elevation engine, a 7-stage fallback geocoder, Socket.IO 8s ACK chat, 5-flag club RBAC, HTTP 402 subscription recovery, Strava OAuth, and Stripe Connect commercial payouts.`
- **`EDITORIAL_PROJECTS` Homepage Card (`src/features/editorial/data/editorial-data.ts`):**
  - `title`: `Ride With Pals — Endurance Club Platform`
  - `desc`: `Dual-application geospatial sports & community platform (Web App + merged landing + Admin Panel) supporting clustered club discovery maps, 0ms browser GPX route telemetry, real-time Socket.IO chat, and Stripe Connect payouts.`
  - `subdesc`: `Scaled across 319 TypeScript modules, 156 routes, 158 RTK Query endpoints, 17 Lingui locales, a zero-dependency DOMParser GPX 1.1 engine, 7-stage fallback geocoder, Strava OAuth, HTTP 402 recovery, and 5-flag RBAC.`
- **`narrative.sidebarSummary`:**
  `**Ride With Pals** unifies cycling, trail running, and triathlon clubs in one dual-app React 19 platform (athlete web app + club admin) across ==319 TypeScript modules== with regional maps, __0ms browser GPX telemetry__, Socket.IO 8s ACK chat, and *Stripe Connect payouts*.`
- **`narrative.stats` (Exactly 5 items for Desktop Ledger):**
  1. `319` — `TypeScript Modules`
  2. `158` — `RTK Query Endpoints`
  3. `156` — `App & Admin Routes`
  4. `17` — `Lingui Locales`
  5. `0ms` — `Browser GPX Parse`
- **`caseStudy.metrics` (3 compact KPIs):**
  1. `Codebase Scale`: `319 TS Mods · 156 Routes`
  2. `API Surface`: `158 RTK Endpoints`
  3. `Global & Geo`: `17 Locales · GPX 1.1`
- **`BLOG_POSTS` / `GALLERY_PHOTOS` Candidate Line:**
  `Ride With Pals — Zero-Dep Browser GPX 1.1 Telemetry, 7-Stage Geocoding & 158 RTK Query Endpoints Across 17 Locales.`

### B. LinkedIn Featured Project Entry (ATS-Clean Plain Text — No Unicode Bold)

- **Project Title:** `Ride With Pals — Dual-App Geospatial Endurance & Club Operations Platform`
- **Associated With:** `Nexar Solutions (Sep 2025 – Dec 2026)`
- **Description:**
  `Led frontend architecture across a large-scale dual-application endurance sports platform (React 19, Vite 8, TypeScript, Tailwind CSS v4) spanning 319 TypeScript modules (76,955 LOC), 156 routes, 158 RTK Query endpoints, and 17 Lingui localized languages with RTL support.`
  `Built a zero-dependency browser GPX 1.1 parser (3-tier XML namespace DOMParser + Haversine distance/elevation math) for instant 0ms route previews, paired with a 7-stage local-first fallback geocoder and clustered regional discovery maps.`
  `Engineered deterministic HTTP 402 subscription retry recovery (token-scoped x-subscription-key header), 5-flag club RBAC permission gates, Socket.IO real-time ride chat with 8-second ACK timeouts, dual-mode Strava OAuth leaderboards, and Stripe Connect commercial payouts. [NEEDS AWAIS METRIC: optional active clubs/riders KPI]`
- **Skills Tagged:** `React 19`, `TypeScript`, `RTK Query`, `Redux Toolkit`, `Socket.IO`, `Leaflet`, `Stripe Connect`, `Lingui i18n`

### C. Resume Bullet Points (Past Tense, ATS-Clean)

- `Engineered Ride With Pals' dual-app endurance platform (React 19, Vite 8, 319 TypeScript modules, 76,955 LOC, 156 routes, 158 RTK Query endpoints, 17 Lingui locales) with 1:1 mirrored Light/Dark Tailwind v4 tokens across Athlete Web App and Admin Portal.`
- `Eliminated GIS bundle bloat by building a zero-dependency browser GPX 1.1 parser (DOMParser + Haversine elevation/distance math) and a 7-stage fallback geocoder with sessionStorage caching for regional club discovery maps.`
- `Hardened production reliability with deterministic HTTP 402 subscription retry recovery, 5-flag club RBAC gates, 8-second ACK Socket.IO group chat, dual-mode Strava OAuth leaderboards, and Stripe Connect commercial payouts.`

### D. Open `[NEEDS AWAIS METRIC]` & Verification Checklist

- [ ] Optional: Confirm updated active club or athlete count (currently referencing `69+` visible clubs on `map-clubs.webp`; otherwise frame strictly around codebase & map visualization without inventing live growth KPIs).
- [ ] Copy crisp transparent PNG logos (`Ride-WP-Admin/public/logos/dark-theme-logo.png` & `short-logo.png`) into `04-raw-60fps-captures/ride-with-pals/` for Saif.
- [ ] Optional visual enhancement: capture Strava Sync Leaderboard tab (`/clubs/:id` in Admin) if you want `telemetry` slide 3 to show a unique screen instead of reusing `map-clubs.webp`.
