# Ride With Pals — Dual-App Architecture & Technical Blueprint (100% Code-Verified)

**Repositories:**

1. **Athlete & Club SaaS (`Ride-WP`):** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\Ride-WP` (**182** TS/TSX modules · **143** `<Route>` declarations · **138** RTK Query endpoints · **17** Lingui locales)
2. **Platform Operations Admin (`Ride-WP-Admin`):** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\Ride-WP-Admin` (**120** TS/TSX modules · **13** routes · **20** RTK Query endpoints · bilingual Markdown/DOCX CMS)

---

## 1. Executive Thesis

Ride With Pals is a 17-locale, multi-tenant endurance sports SaaS and administrative ecosystem (**302 TypeScript modules, 156 total routes, 158 RTK Query endpoints**) uniting geospatial club discovery, a zero-dependency browser `DOMParser` GPX 1.1 & Haversine elevation engine, Strava OAuth leaderboards, Socket.IO real-time ACK-queued group chat, granular 5-flag club RBAC with HTTP `402` session recovery, and Stripe Connect Express club commerce.

## 2. Verified Tech Stack Matrix (`package.json`)

- **Core & Build (Both Apps):** React `19.2.4` / `19.2.6`, TypeScript `6.0.2`, Vite `8.0.4` / `8.0.12`, React Router `7.17.0`, Tailwind CSS v4 (`4.3.0` via `@tailwindcss/vite`), GSAP `3.15.0`, Framer Motion `12.40.0`
- **State, Caching & i18n:** Redux Toolkit `2.12.0` + RTK Query (**16** `*ApiSlice.ts` modules in `Ride-WP` + **6** in `Ride-WP-Admin`) + `redux-persist`, `@lingui/core` & `@lingui/react` `6.6.0` (**17 locales**: `ar, ca, da, de, en, es, eu, fr, gl, hi, it, nl, no, pt, ru, sv, ur`)
- **Geospatial & Zero-Dep GPX Engine:** `leaflet` `1.9.4` + `react-leaflet` `5.0.0` over Google Maps roadmap tiles (`mt0..mt3`), `react-google-autocomplete`, Google Geocoding REST + OSM Nominatim 7-stage waterfall, browser-native `DOMParser` (`application/xml`) GPX 1.1 parser & generator
- **Real-Time, Auth, Fintech & CMS:** `socket.io-client` `4.8.3` (`8s` ACK queue), Firebase `12.18.0` (Google/Apple OAuth), Stripe Connect Express & Checkout, Strava OAuth + km leaderboard sync, Recharts `3.8.1`, lazy-loaded `mammoth` `1.12.1` (`.docx` ingestion in `Ride-WP-Admin`)

## 3. System Architecture & 3-Tier Data Flow

```mermaid
flowchart LR
  GPX["Browser DOMParser GPX 1.1 + 7-Stage Geocoder"] --> RTK["158 RTK Query Endpoints + 402 Recovery"]
  RBAC["5-Flag Tenant RBAC + Per-User Club Isolation"] --> RTK
  RTK --> Integrations["Stripe Connect · Strava OAuth · Socket.IO (8s ACK)"]
  Admin["Ride-WP-Admin (Feature Flags + 70%-Leaner DOCX CMS)"] --> RTK
```

### Portfolio Interactive SVG Node Spec (`CaseStudyReader`)

- **Node 1 (`col: 0, row: 0`):** `id: "gpx"` · `label: "Native GPX & Geo"` · `sublabel: "DOMParser + 7-Stage Map"`
- **Node 2 (`col: 0, row: 1`):** `id: "rbac"` · `label: "5-Flag Club RBAC"` · `sublabel: "Tenant Isolation + 402"`
- **Node 3 (`col: 1, row: 0`):** `id: "rtk"` · `label: "158 RTK Endpoints"` · `sublabel: "17 Locales · Dual Apps"`
- **Node 4 (`col: 1, row: 1`):** `id: "socket"` · `label: "Socket.IO Chat Bus"` · `sublabel: "8s ACK · 1:1 & Ride Rooms"`
- **Node 5 (`col: 2, row: 0`):** `id: "fintech"` · `label: "Stripe & Strava"` · `sublabel: "Connect Express + OAuth"`
- **Node 6 (`col: 2, row: 1`):** `id: "admin"` · `label: "Admin & DOCX CMS"` · `sublabel: "-70% Payload + Plan Flags"`
- **Edges:** `gpx -> rtk ("Compute")`, `rbac -> rtk ("Authorize")`, `rtk -> socket ("Join Room")`, `rtk -> fintech ("Settle")`, `admin -> rtk ("Govern")`

## 4. Deep-Dive Engineering Subsystems (Verified Source Paths)

1. **Zero-Dependency GPX 1.1 Parser, Haversine Telemetry & 7-Stage Geocoder** (`Ride-WP/src/features/public-club/pages/RideJoining.tsx`, `utils/activityUtils.ts`, `services/clubGeocoding.ts`):
   - Parses `<trkpt>`, `<rtept>`, and `<wpt>` via browser `DOMParser` (`application/xml`) with a 3-tier namespace fallback, computing Haversine distance (`R = 6371 km`), positive vertical elevation gain, and Loop vs. Point-to-Point topology (`finishDistKm < 0.25`)—falling back to highway-stripped OSM Nominatim geocoding or synthesized `2.5 km` 7-point loops when no GPX exists.
   - Resolves 69+ regional club markers through a 7-stage waterfall (`lat/lng` → regex → memory → `sessionStorage` → city dictionary → Google Geocoding → deterministic `offsetId % 7` jitter).
2. **Multi-Tenant RBAC Isolation & Transparent `402` Subscription Recovery** (`src/hooks/useActiveClub.ts`, `useClubPermissions.ts`, `components/layout/PermissionGate.tsx`, `api/subscriptionSession.ts`):
   - Scopes `selectedClubId_${userId}` per user to prevent cross-account tenant bleed, enforces `Owner > Admin > isFullAccess` + 5 granular member permission flags, and intercepts HTTP `402 SUBSCRIPTION_EXPIRED` to transparently retry once with `x-subscription-key` so renewal flows never deadlock.
3. **Socket.IO `8s` ACK Queue & `-70%` Bilingual DOCX CMS Adapter** (`Ride-WP/src/features/chat/services/socketService.ts`; `Ride-WP-Admin/src/features/cms/utils/contentAdapter.ts`, `documentParser.ts`):
   - Wraps 1:1 and `rideId` group messages in an `8s` ACK promise queue; `Ride-WP-Admin` controls SaaS plan feature flags (`stravaConnection`, `gpxDownload`, `clubStripeIntegration`, `paidActivities`, `premiumChat`) and serializes code-split `mammoth` `.docx` uploads into compact Markdown (~70% smaller than legacy JSON blocks).
