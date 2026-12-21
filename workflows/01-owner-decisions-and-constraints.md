# 01 — Owner Decisions & Session Constraints

These rules reflect explicit decisions made by **Sohan Bhandari** during the portfolio session. Do not override them unless the owner explicitly instructs otherwise.

## 1. Visual Design Authority vs. Personal Data

- **Visual Structure**: Faithfully preserve the visual composition, section rhythm, split desktop screen (`left scrolling panels` + `right sticky 3D late-90s Macintosh workshop desk`), color tokens (`#0f0e0d` room, `#f7f4ea` cream cards, `#dddddd` platinum bar/chrome, `#007070` / `#5fb8b8` teal accents), and scroll-driven camera motion modeled after `https://www.c-na.dev/`.
- **Personal Content**: 100% of names, links, projects, bios, and skill assets belong strictly to **Sohan Bhandari**:
  - Name: `Sohan Bhandari`
  - Role: `Full-Stack Developer`
  - GitHub: `https://github.com/Sohanbhandari`
  - LinkedIn: `https://www.linkedin.com/in/sohan-bhandari-90b6912b1`
- **Zero Reference Leakage**: Never include `Sina`, `Gholizadeh`, `c-na.dev`, `hi@c-...`, or `Giftbede` anywhere in visible text, textures, metadata, or fallbacks.

## 2. Content Removals & Truthfulness

- **No "Instructor" / Teaching Copy**: Per explicit owner instruction, removed `"Instructor"` from the role, bio, posters, Mac screen texture, meta tags, Contact tab caption, and sections, and removed all teaching / `Naaz` / `Hubballi` experience wording. Keep the identity strictly `Full-Stack Developer`.
- **Owner-Supplied Assets & Verified Contact Slots**:
  - `portfolioConfig.contact.email`: `'sohanvinodbhandari@gmail.com'`
  - `portfolioConfig.contact.resumeUrl`: `'/Sohan_Bhandari_Resume.pdf'` (`public/Sohan_Bhandari_Resume.pdf`)
  - `portfolioConfig.identity.portraitImage`: `'/images/profile-sohan.jpg'` (`public/images/profile-sohan.jpg`)
  - Project `.image` screenshots: keep `null` (using Mac architecture schematics) until owner-supplied screenshots are added.
  - `portfolioConfig.playground`: keep 5 cartridge-inspired configurable placeholder slots (`placeholder slot`); do not invent fake playable games, high scores, or leaderboards.
  - Project statuses (`EstateX`, `RoamRadar`, `StackVeda`, `Sprinkster`, `GPS Finder`, `Odoo x KAHE National Hackathon` 16-module ERP finalist, `Multi-Tenant Learning & Coaching SaaS` scaffold stage): keep truthful without fabricated metrics or unverified URLs.

## 3. Uncluttered UI & Typography Rules

- **Header Navigation**: Keep ONLY the 4 compact top-level links (`Work`, `About`, `Playground`, `Contact`) plus `Resume`, sound toggle, and `Explore desk ->`. Do not crowd the header bar with extra links (`#skills` and `#experience` live under `#about` in document flow and highlight `About`).
- **Hero CTA**: Keep ONE primary teal CTA button (`Explore the desk ->`) plus the bottom `↓ Scroll to see the work` link. Do not add extra secondary Hero buttons.
- **Fullscreen Explore Mode**: Clicking **"Explore the desk ->"** (or **"Explore desk ->"**) hides the left content panel (`<main>` and `<footer>`) so the 3D workshop desk fills `100vw × calc(100svh - 40px)` below `<Header />`; pressing `Escape`, clicking `Exit desk`, or clicking a nav link/Mac icon restores the split view cleanly.
- **3D Viewport Overlay**: Show the interactive HUD bar (`Drag to orbit...`, camera presets, `Exit desk`) **only** when `exploreMode` is active so normal scrolling stays visually pure.
- **Avoid Over-Pixelation on Small Text**:
  - Use `"Pixelify Sans"` (`font-display`) strictly for large headings (`h1`, `h2`, project/card `h3`, `SB` monogram).
  - Use `"IBM Plex Mono"` (`font-body`) for `10px–13px` nav items, eyebrows, subtitles, skill chips, compact buttons, and footer labels so text remains sharp and legible.
  - Keep `PixelDitherCanvas` at a fine cell size (`4px` hero / `5px` about) with subtle teal alpha so hero copy maintains clean contrast.

## 4. 3D Hardware & Interactivity Adjustments

- **No Floating / Clipping / Z-Fighting Glitches**:
  - Every shelf prop (e.g. orange shelf robot feet & books) must rest flush on its supporting shelf (`y = -0.415` on lower shelf); right shelf requires side uprights.
  - Left CRT cart uses a 4-leg open frame resting at desk `y = 0.0`.
  - ADB mouse cord and helical keyboard cord (`TubeGeometry`) must route cleanly without piercing the orange floppy caddy.
  - Textured planes (floppy labels, Contact card front face, posters, CRT glass, Rubik's faces) require >= `0.004` Z-offset from backing solids to avoid z-fighting.
- **Interactive 3D Desk Expectations**:
  - **Keyboard Click**: Clicking the 3D keyboard/keycaps animates tactile key-travel bounce and opens/cycles terminal commands (`whoami`, `ls projects/`, `cat stack.json`, `open contact`) live on the Macintosh CRT screen.
  - **Macintosh CRT & Hardware**: Monitor dynamically showcases the active hovered/scrolled project (`estatex.app`, `roamradar.app`, etc.) with 3-node schematic architecture and `VIEW CASE STUDY ->` right on screen (framed alongside the lifted floppy disk in `Work`), `stack.app` in Skills, `devlab.rom` in Playground, and `rolodex.app` in Contact. Clicking left desktop icons jumps to sections; clicking a showcased project window or the 3.5" floppy drive opens its Case Study modal; clicking the close square / `TERMINAL >_` button toggles Terminal.
  - **Custom Retro Cursors & Animated Boot Loader**: Root pointer uses a System 7 pixel arrow and interactive 2D/3D targets use a teal-cuffed pixel hand cursor (`src/index.css`, `.mac-hover-interactive`). Reloading shows the animated `boot.sys` Macintosh loader (`DeskLoader.tsx`) rather than flashing a static SVG picture.
  - **Floppy Disks**: Chamfered extruded 3.5" disks in an open-front U-caddy lift and tilt cleanly toward the camera (`rotY > 0`) on hover/scroll with a black-bordered retro pointer badge; clicking opens Case Study.
  - **Contact Card Box**: Hollowed caddy + tabbed cards stay synced with `ContactSection` tabs; clicking tabs switches active tab; clicking the card opens LinkedIn/GitHub or cycles tabs.
  - **Other Desk Props**: CRT TV cycles 3 channels (`DEV`, `FULL-STACK // 97`, `CH-03` test bars); SNES/cartridges/handheld jump to `#playground`; posters jump to sections; Rubik's cube spins 90 deg; shelf robot nods.
