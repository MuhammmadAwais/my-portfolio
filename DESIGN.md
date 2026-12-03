---
name: Deep Dark Charcoal & Lavender
colors:
  surface: '#0d0d0d'
  surface-dim: '#080808'
  surface-bright: '#1c1c1c'
  surface-container-lowest: '#000000'
  surface-container-low: '#111111'
  surface-container: '#171717'
  surface-container-high: '#1f1f1f'
  surface-container-highest: '#272727'
  on-surface: '#ffffff'
  on-surface-variant: '#d6e0ff'
  inverse-surface: '#f5f6ff'
  inverse-on-surface: '#000000'
  outline: '#2d2d2d'
  outline-variant: '#1e1e1e'
  surface-tint: '#cac5fe'
  primary: '#cac5fe'
  on-primary: '#000000'
  primary-container: '#171532'
  on-primary-container: '#dddfff'
  inverse-primary: '#5d58b0'
  secondary: '#d6e0ff'
  on-secondary: '#000000'
  secondary-container: '#24273a'
  on-secondary-container: '#d6e0ff'
  tertiary: '#6870a6'
  on-tertiary: '#ffffff'
  tertiary-container: '#4f557d'
  on-tertiary-container: '#dddfff'
  error: '#f75353'
  on-error: '#ffffff'
  error-container: '#341416'
  on-error-container: '#ffb4ab'
  success: '#49de50'
  on-success: '#000000'
  success-container: '#0e2b13'
  on-success-container: '#8cf291'
  primary-fixed: '#dddfff'
  primary-fixed-dim: '#cac5fe'
  on-primary-fixed: '#000000'
  on-primary-fixed-variant: '#242250'
  secondary-fixed: '#d6e0ff'
  secondary-fixed-dim: '#6870a6'
  on-secondary-fixed: '#000000'
  on-secondary-fixed-variant: '#1e223b'
  tertiary-fixed: '#4f557d'
  tertiary-fixed-dim: '#24273a'
  on-tertiary-fixed: '#ffffff'
  on-tertiary-fixed-variant: '#d6e0ff'
  background: '#000000'
  on-background: '#ffffff'
  surface-variant: '#242633'
typography:
  display:
    fontFamily: Mona Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Mona Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Mona Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Mona Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Mona Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Mona Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-md:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  body-sm:
    fontFamily: Mona Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Mona Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Mona Sans
    fontSize: 10px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
  code-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 22px
    letterSpacing: -0.01em
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: -0.005em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0em
rounded:
  sm: 0.375rem
  DEFAULT: 0.625rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

> [!WARNING]
> **TEMPLATE FILE (PrepWise) — Scheduled for Portfolio Rewrite in Phase 2.** Kept intact as a structural template; do not apply PrepWise tokens below until `DESIGN.md` is rewritten for `my-portfolio`.

## Design Philosophy & Identity

Obsidian Slate & Lavender is a dark digital canvas engineered for high focus, clarity, and visual depth. Rather than adopting cold monochrome grays or aggressive neon contrasts, this system builds on a true pitch-black background foundation (`#000000`), moody midnight indigo layers (`#171532`), and soft, luminous lavender-periwinkle accents (`#CAC5FE` / `#DDDFFF`).

The tactile feel stems from subtle gradient borders (`border-gradient`), dual-layer glass containers (`dark-gradient`), and soft ambient lighting. Text maintains exceptional legibility with pure white (`#FFFFFF`) for display hierarchy and soft sky slate (`#D6E0FF`) for reading surfaces, preventing visual fatigue across extended sessions.

---

## Colors

The palette divides cleanly into functional tiers: true black canvas, structural slate midtones, high-contrast lavender action triggers, and unambiguous semantic indicators.

### 1. Foundational Canvas & Structural Layers
- **True Black Canvas (`#000000` - `background`):** Pure pitch black backdrop providing infinite contrast and zero glare.
- **Card Gradient (`#1A1C20` → `#08090D` - `dark-gradient`):** Directional vertical gradient used across cards, modals, and preview panes to provide tangible surface curvature against the black canvas.
- **Midnight Indigo Core (`#171532` → `#08090D` - `blue-gradient-dark`):** Saturated deep indigo base reserved for high-prominence banners, call-to-action blocks, and live interviewer frames.
- **Interactive Elevated Fill (`#27282F` - `dark-200`):** Used on pill inputs, secondary buttons, and active interactive controls.
- **Sub-panel Neutral (`#242633` - `dark-300`):** Secondary container surface for nested data lists and compact cards.

### 2. Primary Action System & Accents
- **Key Primary (`#CAC5FE` - `primary-200`):** Soft, luminous lavender that commands instant visual priority without harsh glare.
- **On-Primary Contrast (`#000000` - `on-primary`):** Pure black text applied directly on primary buttons to guarantee strict WCAG AAA (12.4:1) readability.
- **Primary Ice Accent (`#DDDFFF` - `primary-100`):** High-key pale lilac used for brand wordmarks, hero headings, and key status highlights.
- **Lavender Wash Gradient (`#FFFFFF` → `#CAC5FE` - `blue-gradient`):** Horizontal gradient applied to user avatars and glowing indicator elements.

### 3. Supporting Slate Hierarchy
- **Secondary Sky Slate (`#D6E0FF` - `light-100`):** High-legibility neutral tint for body copy, paragraph text, and input placeholders.
- **Muted Periwinkle (`#6870A6` - `light-400`):** Mid-tone slate for supporting subtitles, timestamps, and behavioral taxonomy badges.
- **Twilight Steel (`#4F557D` - `light-600`):** Intermediate neutral for mixed-category badges and divider lines.
- **Dark Night Slate (`#24273A` - `light-800`):** Deep charcoal-slate used for technical difficulty tags and muted counter boxes.

### 4. Semantic & Diagnostic Diagnostics
- **Success Positive (`#49DE50` - `success-100` / Hover `#42C748` - `success-200`):** Clean emerald green dedicated to active call states, positive feedback scores, and successful completions.
- **Destructive Alert (`#F75353` - `destructive-100` / Hover `#C44141` - `destructive-200`):** Coral crimson reserved for disconnect actions, critical errors, and validation warnings.
- **Hairline Outline (`#4B4D4F` → `rgba(75, 77, 79, 0.2)` - `border-gradient`):** 1px structural framing that separates dark panels cleanly from the deep canvas without harsh borders.

---

## Typography

The typography pairs **Mona Sans** (contemporary grotesque with geometric ink traps and crisp screen rendering) with **JetBrains Mono** (precision monospaced partner for technical metrics and structured code).

### 1. Mona Sans (Primary Interface System)
- **Headlines & Display (700 Bold & 800 Extra-Bold):** Tight negative tracking (`-0.03em` to `-0.015em`) creates authoritative, modern headlines that command structure without visual clutter.
- **Labels & Interactive Triggers (600 & 700 Bold):** Slight positive tracking (`+0.01em` to `+0.04em`) ensures immediate legibility on pill buttons, navigation links, and compact category tags.
- **Body & Paragraphs (400 Regular):** Open apertures and balanced line heights (`22px` to `24px`) rendered in `#D6E0FF` ensure zero eye fatigue across extended reading.

### 2. JetBrains Mono (Technical & Data Partner)
- Strict monospace alignment reserved for score ratios (e.g. `92/100`), execution timers, JSON logs, code samples, and telemetry readouts.
- Increased x-height and clear glyph distinction prevents misreading critical numbers and punctuation.

---

## Layout & Spacing

A disciplined layout rhythm structured on an 8pt base grid:

- **Desktop (≥ 1280px):** Max container width `1280px` (`max-w-7xl`), centered with `3rem` (`px-16`) horizontal gutter and `2.5rem` to `3rem` section gaps.
- **Tablet (768px – 1279px):** 2-column wrapping grid with `1.5rem` gutters.
- **Mobile (< 768px):** Single-column stacked stream with `1rem` (`px-4`) canvas margin, ensuring all buttons and cards stretch comfortably to full width.
- **Micro-Spacing Hierarchy:**
  - `space-xs` (4px): Icon-to-text inline gap
  - `space-sm` (8px): Badge padding, chip gaps, helper text spacing
  - `space-md` (16px): Card internal cell gaps, form input vertical stacking
  - `space-lg` (24px): Card header-to-content separation
  - `space-xl` (40px): Section-to-section layout intervals

---

## Elevation & Depth

Depth is established through layered gradients and dual-frame borders rather than heavy blur drop shadows:

1. **Dual-Border Framing:**
   - Cards sit inside a wrapper with a 0.5px or 1px gradient stroke:
     `background: linear-gradient(180deg, #4B4D4F 0%, rgba(75, 77, 79, 0.2) 100%)`
   - Inside the border, the card body applies `dark-gradient` (`#1A1C20` to `#08090D`), creating a beveled metallic glass aesthetic.

2. **Ambient Lavender Glows:**
   - Active interactive states (focused inputs, hovered primary buttons, speaking AI avatars) cast soft lavender light:
     `box-shadow: 0 0 20px -2px rgba(202, 197, 254, 0.35)`
   - AI avatar speaking pulse: `animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite` using `#CAC5FE` at 75% opacity.

3. **Background Substrate:**
   - Subtle geometric SVG pattern overlay (`/pattern.png`) positioned top-center with no-repeat, blending seamlessly into the `#000000` base.

---

## Shapes & Geometry

- **Pills (`rounded-full` / 9999px):** Standard for all interactive CTA buttons, input fields, and inline status badges. This softens the technical aesthetic and creates a warm, approachable modern feel.
- **Cards & Primary Modules (`rounded-2xl` / 16px):** Used for interview cards, auth panels, and dashboard containers.
- **Feature Banners & Hero Wrappers (`rounded-3xl` / 24px):** Reserved for hero callout blocks and prominent call banners.
- **Sub-elements & Category Flags (`rounded-bl-lg` / 8px):** Corner flags anchored to the top-right of cards.

---

## Component Specifications

### Buttons
- **Primary CTA:**
  - Background: `#CAC5FE` (`primary-200`)
  - Text: `#000000` (`on-primary`), `font-bold`, `label-lg`
  - Shape: `rounded-full`, min-height `40px` (`min-h-10`), padding `0 20px`
  - Hover: `background: rgba(202, 197, 254, 0.85)`, scale lift `1.01`
  - Active: `background: #DDDFFF`

- **Secondary / Ghost:**
  - Background: `#27282F` (`dark-200`)
  - Text: `#CAC5FE` (`primary-200`), `font-bold`
  - Shape: `rounded-full`, min-height `40px`, padding `0 20px`
  - Hover: `background: rgba(39, 40, 47, 0.8)`

- **Call Action (Connect):**
  - Background: `#49DE50` (`success-100`)
  - Text: `#FFFFFF`, `font-bold`, `label-lg`
  - Shape: `rounded-full`, min-width `112px`, padding `12px 28px`
  - Hover: `#42C748` (`success-200`)
  - Connecting State: Animated ping ring around the button container.

- **Disconnect / End Call:**
  - Background: `#F75353` (`destructive-100`)
  - Text: `#FFFFFF`, `font-bold`, `label-lg`
  - Shape: `rounded-full`, min-width `112px`, padding `12px 28px`
  - Hover: `#C44141` (`destructive-200`)

### Form Inputs & Text Fields
- Container: `rounded-full`, min-height `48px` (`min-h-12`), padding `0 20px`
- Background: `#27282F` (`dark-200`)
- Border: `1px solid rgba(75, 77, 79, 0.4)`
- Typography: Mona Sans 14px (`body-md`), text color `#FFFFFF`
- Placeholder: `#D6E0FF` (`light-100`) with 70% opacity
- Focus State: Border color shifts to `#CAC5FE` with subtle `0 0 0 2px rgba(202, 197, 254, 0.25)` ring.

### Cards & Container Panels
- **Dual-Layer Interview Card:**
  - Outer Wrapper: `p-0.5 rounded-2xl` with `border-gradient` (`#4B4D4F` to `rgba(75, 77, 79, 0.2)`)
  - Inner Body: `dark-gradient` (`#1A1C20` to `#08090D`), `rounded-2xl`, padding `24px`
  - Top-Right Badge: `rounded-bl-lg`, padding `8px 16px`, typography `label-md`
- **CTA Hero Card:**
  - Background: `blue-gradient-dark` (`#171532` to `#08090D`), `rounded-3xl`, padding `24px 64px`

### Category & Status Badges
- **Behavioral:** Background `#6870A6` (`light-400`), text `#FFFFFF`
- **Mixed:** Background `#4F557D` (`light-600`), text `#FFFFFF`
- **Technical:** Background `#24273A` (`light-800`), text `#D6E0FF`
- Shape: Pill or corner-docked tag with `font-semibold`, `text-xs`

### Realtime AI Transcripts & Audio Viewports
- Outer border gradient wrapper with inner `dark-gradient` fill.
- Smooth transition on incoming transcript text:
  `opacity-0` → `opacity-100` via `keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }`
- Text rendered in `#FFFFFF`, size 18px (`text-lg`), center aligned.