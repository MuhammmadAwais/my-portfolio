# Project Overview — Muhammad Awais Latif Flagship Portfolio

## 1. Vision & Positioning

A flagship interactive portfolio positioning **Muhammad Awais Latif** as a **Senior Frontend Engineer & Full-Stack AI-Assisted Web Developer**.

Rather than a static template or a slow 3D gimmick, the portfolio delivers an **Adaptive Apple Ecosystem** on the web:

- **Desktop & Landscape Tablet (`>= 768px`):** An authentic, zero-friction **macOS Sequoia Liquid-Glass Desktop** (`<1s` LCP) featuring draggable/resizable windows, spring-magnified Dock, working Control Center, Sonoma Showreel Video Widget, real zsh-style `Terminal.app`, `Cmd+K` Spotlight with **"Ask Awais AI"**, and an upgraded `Contact.app` with an interactive **3D Location/Timezone Globe**.
- **Mobile (`< 768px`):** Automatically adapts into a fluid **iOS Home Screen** with squircle app icons, Showreel widget, and rubber-banded spring bottom sheets (`apple-design`).
- **Dual-Route Case Studies & Editorial Scroll Mode:** Every flagship project also resolves at a crawlable, shareable URL (`/projects/[slug]`) and via a **1-click Editorial Scroll View** toggle in the Menu Bar — unlocking Apple-product-page scroll storytelling (`Lenis` + `GSAP ScrollTrigger`) and Saif's **3-Tier Video Suite** while maintaining `95–100` Lighthouse scores and full SEO/AIO discoverability (`/llms.txt`).

---

## 2. Core Applications & Surfaces

| Surface / App                        | Slice (`src/features/`)           | Primary Experience                                                                                                                                                                                                                                                                            |
| :----------------------------------- | :-------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **macOS Desktop Shell**              | `desktop/`                        | Dynamic cursor-reactive Shader Wallpaper (Dark/Light aware), top `36px` Menu Bar (live PKT/local clock, Spotlight trigger, Control Center, Editorial View switch), Desktop folder shortcuts, Sonoma **Showreel Video Widget** (`6s` silent loop), and spring-magnified **Dock**.              |
| **Window Manager**                   | `window-manager/`                 | `1:1` pointer-captured dragging, focus z-index stack, traffic-light close/minimize/maximize, origin-aware `layoutId` / spring open & close, `Escape` / keyboard shortcuts.                                                                                                                    |
| **QuickTime Showreel Player**        | `desktop/` (or `window-manager/`) | Expands from the Sonoma Desktop Showreel Widget (`layoutId`) into a `16:9` frameless QuickTime X glass player streaming Saif's `30–45s` Master Showreel with sound, scrub bar, and chapter pills.                                                                                             |
| **Finder (`Portfolio`)**             | `finder/`                         | Sidebar (`Work`, `About`, `Resume`, `Archive`) + Icon Grid & **Split Preview Mode** (autoplaying Saif's silent `5–8s` Micro UI Loop per project) + Quick Look (`Spacebar`) for screenshots, `TLDR.txt`, `.glb` 3D previews, and `"Open Full Case Study →"`.                                   |
| **Case Study Reader & Safari**       | `safari/` + `/projects/[slug]`    | Scrollable Apple-style engineering case study (`Lenis` + `GSAP ScrollTrigger`) with Saif's `90–150s` Voice-Over Walkthrough (docking into **Picture-in-Picture** on scroll), architecture diagrams, metrics tickers, and Developer Blog articles.                                             |
| **Terminal (`Skills & Live Stats`)** | `terminal/`                       | Displays categorized Tech Stack immediately on open (matching Figma `09-terminal`), plus an interactive CLI (`help`, `projects`, `stack`, `github` live stats, `showreel`, `contact`, `whoami`, `clear`).                                                                                     |
| **Contact (`Mail + 3D Globe`)**      | `contact/`                        | Split macOS window: validated **In-App Message Composer** (`POST /api/contact` → Supabase + custom-domain email & auto-reply) + quick links (`Schedule a Call`, `Email`, `GitHub`, `LinkedIn`, `X`) alongside a lazy-loaded **Interactive 3D Location/Timezone Globe** (`React Three Fiber`). |
| **About Me**                         | `about/`                          | Developer story, engineering philosophy, career highlights, and optional interactive 3D developer pass / card slot.                                                                                                                                                                           |
| **Resume Viewer**                    | `resume/`                         | Crisp interactive PDF / structured resume preview with zoom and 1-click PDF download (`public/assets/documents/resume.pdf`).                                                                                                                                                                  |
| **Photos (`Gallery`)**               | `photos/`                         | Categorized Bento gallery (`Library`, `Conferences`, `Setup`, `Snapshots`) with lightbox zoom.                                                                                                                                                                                                |
| **Spotlight + "Ask Awais AI"**       | `desktop/` (`spotlight`)          | `Cmd+K` / `Ctrl+K` command palette for instant app/project launch, theme/sound actions, and streaming **"Ask Awais AI"** Q&A powered by Gemini Flash Free Tier.                                                                                                                               |
| **Mobile iOS Shell**                 | `mobile-shell/`                   | Native-feeling iPhone Home Screen, Status Bar, Showreel card, bottom Tab Bar, and swipe-to-dismiss spring sheets for `< 768px` viewports.                                                                                                                                                     |

---

## 3. Content Strategy (Demo Placeholders → Real Assets)

During Phases 1–4, all project cards, videos, metrics, resume, and blog items read from **strictly typed demo placeholder modules** (`Project Alpha`, `Project Beta`, `Project Gamma`, using `public/assets/placeholders/*`). In **Phase 5**, real project case studies, Saif's Cloudinary video URLs, custom `.glb` models, and `resume.pdf` drop into those typed configs with zero component refactoring.
