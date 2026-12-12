# Ride With Pals — Dual-Audience Case Study & Asset Map (Code-Verified)

## 1. Hero Metadata

- **Slug:** `ride-with-pals`
- **Title:** Ride With Pals — Multi-Tenant Geospatial Endurance Club & Fintech SaaS
- **Short Name:** Ride With Pals
- **Tagline:** 17-locale athlete, club-owner, and admin ecosystem with zero-dependency GPX telemetry, Strava sync, Socket.IO rooms, and Stripe Connect.
- **Role:** Full-Stack & Frontend SaaS Engineer (Nexar Solutions)
- **Year:** 2025 – 2026
- **Live URL:** `https://ride-with-pals.vercel.app`
- **Top Stack Pills:** `React 19` · `TypeScript 6` · `Redux RTK Query (158)` · `Leaflet + GPX 1.1` · `Stripe Connect` · `Socket.IO`

## 2. Editorial Narrative

- **Executive Summary:** Spanning two coordinated applications (`Ride-WP` and `Ride-WP-Admin`, 302 TypeScript modules, 156 routes, 17 languages), Ride With Pals replaces fragmented WhatsApp chats, raw GPX attachments, and spreadsheets for cycling, running, and triathlon clubs with a unified geospatial, social, and commercial operating system.
- **The Product Friction (Problem):** Endurance club organizers juggle disconnected chat apps, manual GPX links, unverified RSVPs, and ad-hoc bank transfers for club dues and merchandise—while platform operators need fine-grained plan feature flags and bilingual legal/CMS control without database bloat.
- **The Architectural & UX Solution:** Athletes explore 69+ regional clubs through a 7-stage geocoded map, inspect Mallorca-grade GPX 1.1 polylines parsed natively in-browser with Haversine distance and elevation-gain telemetry, sync to Google Calendar, and unlock `8s` ACK-queued Socket.IO ride chat upon joining. Behind the scenes, club owners delegate 5 granular RBAC permissions across 31 management routes with HTTP `402`-resilient Stripe Connect billing, governed by a dedicated Admin portal featuring SaaS feature-flag toggles (`stravaConnection`, `gpxDownload`, `paidActivities`) and a code-split `.docx`-to-Markdown CMS (~70% smaller payloads).

## 3. Implementation Highlights

- 302 TypeScript modules, 156 routes, 158 RTK Query endpoints & 17 Lingui locales across User/Club + Admin apps
- Zero-dependency `DOMParser` GPX 1.1 route/elevation calculator + 7-stage Google/OSM Nominatim geocoder
- 5-flag per-member `<PermissionGate>` RBAC, user-scoped tenant isolation & transparent HTTP `402` retry recovery
- Stripe Connect Express payouts, Strava OAuth leaderboards, `8s`-ACK Socket.IO chat & `-70%` `.docx` Markdown CMS

## 4. Curated Asset Mapping (`C:\Users\Prime\Downloads\projects\Ride with Pals`)

> **Strict Curation Rule:** Showcase **ONLY** the 6 populated dark-mode captures below; exclude the zero-state `$0.00` light-mode screenshots.

| Case Study Slot               | Source File                                                                          | Cleanup Note                                    |
| :---------------------------- | :----------------------------------------------------------------------------------- | :---------------------------------------------- |
| **Hero Poster & Carousel 01** | `FireShot Capture 059...png` _(Regional Map with 69 Clustered Club Avatar Pins)_     | `9/10` — Ready as-is                            |
| **Act 05 Pinned Tall-Scroll** | `FireShot Capture 061...png` _(`CORNISAS RIDE` GPX Route, Telemetry, Chat & Roster)_ | `9.5/10` — Best engineering proof (`1188×1399`) |
| **3D Loop Carousel 02**       | `FireShot Capture 066...png` _(Split-Screen Club Onboarding `Phase 01`)_             | `9/10` — Atmospheric forest cyclist split       |
| **3D Loop Carousel 03**       | `FireShot Capture 058...png` _(Explore Clubs Dark Grid & Sport Filters)_             | `8/10` — Ready as-is                            |
| **3D Loop Carousel 04**       | `FireShot Capture 062...png` _(Monthly Ride Schedule Calendar & Agenda)_             | `8/10` — Ready as-is                            |
| **3D Loop Carousel 05**       | `FireShot Capture 088...png` _(Stripe Connect Commercial Payouts & PCI-DSS)_         | `7.5/10` — Strong fintech architecture signal   |
| **Act 07 Bento Detail**       | `FireShot Capture 064...png` _(8-Tab Club Profile)_ & `076` _(Dark Club Bento)_      | Crop raw `"27"` top-bar breadcrumb in `064`     |
