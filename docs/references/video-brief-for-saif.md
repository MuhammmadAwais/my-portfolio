# Video Production & Export Brief — For Saif (Video Editor)

> **Project:** Muhammad Awais Latif — Flagship macOS Interactive Portfolio  
> **Aesthetic:** Apple WWDC / Linear / Raycast — crisp dark glass UI, smooth spring zoom-ins, tactile cursor tracking, zero cheesy templates or heavy neon text.

---

## Overview: What Videos We Need & Where Each Goes

Our portfolio looks and behaves like **macOS running in the browser**, plus full Apple-style **Case Study pages**. Every video sits inside a **rounded macOS glass window or widget (`12px–16px` corner radius)**, so keep key text/callouts at least **`6%` away from the outer frame edges**.

| Tier   | Deliverable Name                                                    |                   Quantity                   |         Target Length         | Audio Setup                                                          | Where It Plays on the Website                                                                                                                                                                           |
| :----- | :------------------------------------------------------------------ | :------------------------------------------: | :---------------------------: | :------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1A** | **Master Portfolio Showreel** (`showreel-full.mp4`)                 |                    **1**                     |         **30–45 sec**         | **Lo-fi/electronic beat + crisp UI SFX** (`-14 LUFS`)                | Opens in a frameless **macOS QuickTime Glass Player** with **Sound ON** when a visitor clicks the Desktop Showreel Widget or Menu Bar button.                                                           |
| **1B** | **Desktop Widget Teaser Cut** (`showreel-widget-6s.mp4`)            |          **1** _(trimmed from 1A)_           | **5–6 sec** _(seamless loop)_ | **No Audio Track** _(100% silent)_                                   | Plays continuously as a live preview inside a **macOS Sonoma Desktop Widget** on the homepage (`01-homepage`) with a `"▶ Watch Showreel (0:40)"` button.                                                |
| **2**  | **Project Micro UI Loops** (`<project>-loop.mp4`)                   |     **1 per project** _(e.g. 3–4 total)_     | **5–8 sec** _(seamless loop)_ | **No Audio Track** _(100% silent)_                                   | Auto-plays silently inside **macOS Finder's Preview Pane** when hovering/clicking a project folder, and inside project cards in Editorial Scroll Mode.                                                  |
| **3**  | **Deep-Dive Case Study Walkthroughs** (`<project>-walkthrough.mp4`) | **1 per top flagship project** _(2–3 total)_ |        **90–150 sec**         | **Awais Voice-Over (`-16 LUFS`) + subtle `-28 dB` background track** | Top hero video inside each project's **`Full Case Study` page**. Automatically shrinks into a **macOS Picture-in-Picture (PiP)** corner player while recruiters scroll the architecture diagrams below. |

---

## Detailed Creative Direction Per Tier

### Tier 1A & 1B — Master Showreel (`30–45s`) + `6s` Desktop Teaser Cut

- **Pacing:** Fast, rhythmic, Apple-launch style:
  - `0:00–0:04` — Punchy kinetic typography hook (_"Muhammad Awais Latif — Engineering Interfaces That Feel Alive"_) → snap into UI.
  - `0:04–0:32` — Rapid showcase across top flagship builds (desktop + iPhone mockups, dark/light glass transitions, AI streaming moments, smooth 3D perspective tilts).
  - `0:32–0:40` — Engineering speed/stack flash + clean end frame.
- **6-Second Widget Cut (`1B`):** Simply export the single most visually magnetic `5–6 second` sequence from `1A` with **no text overlays at the bottom-left** (where the widget's `"▶ Watch Showreel"` pill sits) and **strip the audio track**.

### Tier 2 — Project Micro UI Loops (`5–8s` each)

- **No intro/outro title slides!** Start on frame 1 right inside the product UI.
- Show **one signature interaction** per project: smooth cursor glide → click → animated result / chart / AI response, with a subtle camera zoom-in (`100% → 118%`) and gentle 3D tilt (`8°–12°`), looping cleanly back to frame 1.

### Tier 3 — Deep-Dive Case Study Walkthroughs (`90–150s` each)

- **Structure over Awais's Voice-Over:**
  1. `0:00–0:20` — **The Problem & Stakes** (clean screen + 1-line callout).
  2. `0:20–1:10` — **Live Product Flow** (cursor spotlighting + zoom callouts on the hardest UX interactions).
  3. `1:10–2:15` — **System Architecture Under the Hood** (minimal animated boxes/arrows overlaid as Awais explains Next.js, Supabase, caching, or AI pipelines).
- **Subtitles:** Do **not** burn large TikTok-style captions into the video! Instead, export a separate **`.srt` / `.vtt` subtitle file** so our custom macOS QuickTime player renders crisp toggleable Apple-style captions.

---

## Export Specifications (Send Master Files — Cloudinary Handles Web Compression)

- **Aspect Ratio:** `16:9` across all deliverables.
- **Resolution:**
  - Master Showreel (`1A`) & Walkthroughs (`3`): **`2560×1440` (2K) or `1920×1080` (1080p)**
  - Widget Teaser (`1B`) & Micro UI Loops (`2`): **`1920×1080` (1080p)**
- **Frame Rate:** **`60 fps`** for Micro UI Loops (`2`) so cursor motion looks native; **`60 fps` or `30 fps`** for Showreel (`1A`) & Walkthroughs (`3`).
- **Codec / Container:** Clean high-bitrate **`MP4 (H.264, High Profile, ~15–25 Mbps)`** — we will upload these masters to Cloudinary, which automatically generates lightweight `AV1` / `WebM` / `H.264` web streams and `.jpg` poster thumbnails.
- **Color Space:** `Rec.709` (standard web sRGB gamma so dark `#09090B` / `#141417` backgrounds match our macOS dark mode without washed-out grays).
