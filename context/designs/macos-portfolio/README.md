# MacOS Portfolio — Figma Reference Archive

- **Source File:** [MacOS Portfolio (Copy)](https://www.figma.com/design/Ckc3mQpX1w8g1oz7TrBHf6/MacOS-Portfolio--Copy-?node-id=0-1) (`Ckc3mQpX1w8g1oz7TrBHf6`)
- **Purpose:** Base design reference for Muhammad Awais Latif's flagship portfolio. Custom design tokens, branding, and content enhancements will build on top of this reference in Phase 2.

## Archive Structure

| Path                             | Contents                                                                                                                                                                                                                                                                         |
| :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens/figma-variables.json`    | Extracted Figma variable definitions (`SF Pro`, blur radii `96`/`50`, traffic-light colors, materials, shadows) across Desktop Dark, Desktop Light, and Mobile iOS.                                                                                                              |
| `metadata/0-1-design-canvas.xml` | Complete 3,320-line XML node hierarchy covering all 32 frames on `0:1` (`🎨 Design`).                                                                                                                                                                                            |
| `metadata/3-310-thumbnail.xml`   | XML node hierarchy for `3:310` (`🖼️ Thumbnail`).                                                                                                                                                                                                                                 |
| `metadata/design-specs.md`       | Structured frame-by-frame coordinate, dimension, and layer breakdown for all 32 Design frames.                                                                                                                                                                                   |
| `screens/thumbnail/`             | `thumbnail.png` (`1280×720`, node `3:310`).                                                                                                                                                                                                                                      |
| `screens/desktop-dark/`          | Native `1440×900` PNG renders for all **9 core portfolio views**: `01-homepage.png`, `02-all-projects-and-resume.png`, `03-specific-project.png`, `04-screenshot-and-notes.png`, `05-photo-dump.png`, `06-about-me.png`, `07-contact-me.png`, `08-blogs.png`, `09-terminal.png`. |
| `screens/desktop-light/`         | Target folder for the 9 Light + Widget `1440×900` renders (node IDs `168027:3419` .. `168027:2087`, full specs in `metadata/design-specs.md`; pending Figma Starter MCP screenshot quota reset).                                                                                 |
| `screens/wallpapers/`            | Target folder for the 5 Figma wallpaper variants (`168027:1801` .. `168027:1797`; primary exported wallpaper already available in `exports/ui-vectors/desktop-wallpaper.png` and `public/assets/wallpapers/`).                                                                   |
| `screens/mobile-ios/`            | Target folder for the 9 Mobile iOS renders (`168027:3732` .. `168027:4017` & `168027:3717`, full layer specs in `metadata/design-specs.md`).                                                                                                                                     |
| `exports/ui-vectors/`            | Exported SVG & PNG UI primitives (`apple-logo.svg`, `menu-label*.svg`, `folder.png`, `desktop-wallpaper.png`, `thumbnail-export.png`).                                                                                                                                           |
| `reference-template/`            | Original JSM MacOS starter `index.css`, `constants.reference.js`, `resume.sample.pdf`, and `author-photos/` kept strictly as structural reference out of `src/` and `public/`.                                                                                                   |

## Mapping Figma Views → `src/features/*`

| Figma View                                           | Node IDs (Dark / Light)        | Target Feature Slice                                   |
| :--------------------------------------------------- | :----------------------------- | :----------------------------------------------------- |
| `HomePage` (MenuBar, Dock, Wallpaper, Desktop Icons) | `168027:3502` / `168027:3419`  | `src/features/desktop` & `src/features/window-manager` |
| `All-Projects and Resume Viewer`                     | `168027:2557` / `168027:2387`  | `src/features/finder` & `src/features/resume`          |
| `Specific-Project`                                   | `168027:2727` / `168027:2243`  | `src/features/finder`                                  |
| `Screenshot View and Notes View`                     | `168027:3265` / `168027:2150`  | `src/features/finder`                                  |
| `Photo Dump`                                         | `168027:2871` / `168027:3601`  | `src/features/photos`                                  |
| `About Me`                                           | `168027:2986` / `168027:1802`  | `src/features/about`                                   |
| `Contact Me`                                         | `168027:3092` / `168027:1910`  | `src/features/contact`                                 |
| `Blogs` (Safari Reader)                              | `168027:3172` / `168027:1992`  | `src/features/safari`                                  |
| `Terminal` (Tech Stack CLI)                          | `168027:3358` / `168027:2087`  | `src/features/terminal`                                |
| `mobile` (iOS Home, Photos, Notes, Contact, Stack)   | `168027:3732` .. `168027:4081` | `src/features/mobile-shell`                            |
