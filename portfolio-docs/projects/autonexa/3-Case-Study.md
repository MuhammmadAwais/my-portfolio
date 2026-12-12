# AutoNexa — Dual-Audience Case Study & Asset Map (Code-Verified)

## 1. Hero Metadata

- **Slug:** `autonexa`
- **Title:** AutoNexa — Regulated 24-Hour Sealed-Bid Vehicle Exchange
- **Short Name:** AutoNexa
- **Tagline:** Bilingual 3-portal Canadian wholesale exchange pairing warm editorial consumer UX with `FOR UPDATE` sealed-bid Postgres RPCs and PostGIS dispatch.
- **Role:** Full-Stack & Frontend Product Engineer
- **Year:** 2026
- **Live URL:** `https://camp-amber.vercel.app`
- **Top Stack Pills:** `Next.js 16` · `TypeScript` · `Supabase RLS + PostGIS` · `TanStack Query v5` · `Stripe v23` · `Tailwind CSS v4`

## 2. Editorial Narrative

- **Executive Summary:** AutoNexa connects Canadian private car sellers (`$0` fee) with OMVIC/AMVIC/VSA-licensed dealerships in a blind 24-hour wholesale auction across 36 localized (`EN`/`FR`) pages and 57 API routes. A dual-atmosphere Tailwind v4 token graph bridges a high-trust editorial consumer storefront (`#FFF8F2` cream & `#8C383E` wine) with an Obsidian dark (`#0C0A09`) B2B trading floor and compliance moderation terminal.
- **The Product Friction (Problem):** Retail drivers lose thousands to dealership trade-in anchoring or endure weeks of classified haggling, while wholesale buyers lack lien-verified private inventory—and naive web auction builds leak reserve prices or suffer concurrent bid race conditions under deadline spikes.
- **The Architectural & UX Solution:** Every listing passes through a 5-step intake wizard (ISO 3779 VIN check-digit validation + 30-day NHTSA cache, `0–100%` coordinate damage HUD hotspots, and client-compressed presigned S3 uploads) into an Admin Compliance Queue before hitting the PostGIS-filtered Dealer Floor (`115` Canadian FSA centroids). Bids execute exclusively inside an atomic `submit_dealer_bid` Postgres RPC (`FOR UPDATE` quota/bid locks, `bigint` CAD cents, idempotency keys) backed by `pg_cron` unsealing, Supabase Realtime clock-synced countdowns, AAL2 MFA, and an immutable SHA-256 chained audit log.

## 3. Implementation Highlights

- Atomic `submit_dealer_bid` Postgres RPC (`FOR UPDATE` row locks, idempotency keys & DB-enforced bid secrecy)
- 23 RLS tables, `bigint` integer CAD cents, AAL2 TOTP MFA & Law-25 erasure-safe SHA-256 chained `audit_logs`
- PostGIS `ST_DWithin` dealer radius filtering across 115 Canadian postal centroids + 30-day VIN decode cache
- Dual-atmosphere Tailwind v4 `@theme` system (`Autumn Editorial` consumer vs. `Obsidian` B2B trading floor, EN/FR)

## 4. Curated Asset Mapping (`C:\Users\Prime\Downloads\projects\Car Bidding Marketplace`)

| Case Study Slot               | Source File                                                                                | Cleanup Note Before Import           |
| :---------------------------- | :----------------------------------------------------------------------------------------- | :----------------------------------- |
| **Hero Poster & Carousel 01** | `FireShot Capture 048...png` _(Twilight Hero + VIN Lookup Card)_                           | Trim `12px` right-edge scrollbar     |
| **3D Loop Carousel 02**       | `FireShot Capture 056...png` _(Admin Listing Moderation & Compliance Queue)_               | Ready as-is (`9/10` B2B clarity)     |
| **3D Loop Carousel 03**       | `FireShot Capture 057...png` _(Seller Telemetry Dashboard — `$36,500 CAD`)_                | Ready as-is                          |
| **3D Loop Carousel 04**       | `FireShot Capture 053...png` _(10-Row Competitive Trust Matrix)_                           | Ready as-is (`9/10` editorial craft) |
| **3D Loop Carousel 05**       | `FireShot Capture 049...png` _(`01. ABOUT AUTONEXA` Metrics & Dual Hubs)_                  | Trim `12px` right-edge scrollbar     |
| **3D Loop Carousel 06**       | `FireShot Capture 054...png` _(Split-Screen `BID · WIN · DRIVE` Auth)_                     | Ready as-is                          |
| **Act 07 Bento Detail**       | `FireShot Capture 050...png` _(Chamfered Seller Value Comparison)_ & `052` _(3-Step Flow)_ | Trim `12px` right scrollbar on `050` |
