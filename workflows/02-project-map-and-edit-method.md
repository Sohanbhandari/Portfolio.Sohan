# 02 — Project Map & Method for Making Changes

## Directory Structure

- `src/config/portfolio.ts` — Single source of truth for identity, nav labels, section headers, projects, skills, experience, playground slots, social/contact URLs, CTAs, and footer.
- `src/App.tsx` — Root split-screen layout (`md:grid` with scrollable `<main>` left column + sticky desktop `<aside>` 3D scene + mobile 3D dialog + CaseStudy / Resume dialogs).
- `src/hooks/`
  - `useSectionScrollProgress.ts` — Tracks `activeSection`, `scrolledProjectId`, and GSAP ScrollTrigger camera stage cursor (`0..4` across Hero, Work, About, Playground, Contact) for forward/reverse scrolling and anchor jumps.
  - `useReducedMotion.ts` & `useWebGLSupport.ts` — Accessibility and fallback detection.
- `src/sections/` — `HeroSection.tsx`, `WorkSection.tsx`, `AboutSection.tsx`, `SkillsSection.tsx`, `ExperienceSection.tsx`, `PlaygroundSection.tsx`, `ContactSection.tsx`.
- `src/components/` — `Header.tsx`, `Footer.tsx`, `MacWindow.tsx`, `SectionHeader.tsx`, `PixelDitherCanvas.tsx`, `PixelIcons.tsx`, `CaseStudyModal.tsx`, `DeskFallback.tsx`, `DeskLoader.tsx`.
- `src/scene/`
  - `WorkshopDeskScene.tsx` — Lighting, `CameraRig`, 8 `AssetSlot` instances, interactive handlers, and Explore HUD.
  - `FloppyDiskItem.tsx` — Chamfered 3.5" floppy body, sliding shutter + cutout, label plane, scroll/hover spring animation, and pointer badge.
  - `InstancedKeycaps.tsx` — Dual-tone instanced mechanical keyboard keycaps inside recessed keywell.
  - `deskTextures.ts` — High-res procedural `CanvasTexture` generators (Cutting Mat `1024x640`, Mac CRT `1024x768`, Posters `512x640`, Floppy Labels `512x512`, Contact Card `512x320`, Cassette `512x256`, Rubik's `256x256`, CRT TV `512x384`).
  - `assetSlots.ts` & `AssetSlot.tsx` — Stable slots mapping `/models/*.glb` with automatic fallback rendering when GLB files are absent.
- `public/images/skills/` — 17 regular PNGs + 17 `-crt.png` themed pixel PNGs.
- `public/models/` — Drop zone for optional GLB overrides (see `public/models/README.md`).

---

## Method for Common Changes

### A. Updating Personal Copy, Projects, Experience, or Contact Links

1. Edit `src/config/portfolio.ts` **only** (never hardcode copy inside `.tsx` components).
2. To add an authentic project screenshot: place the optimized `.webp`/`.png` inside `public/images/projects/` and set `project.image = '/images/projects/<file>'` with clear `imageAlt`.
3. To add a verified email or resume PDF: place the PDF at `public/resume.pdf` and set `contact.resumeUrl = '/resume.pdf'` and `contact.email = '<address>'`.
4. Maintain `title`/`role` free of `"Instructor"` unless explicitly requested back.

### B. Adding or Changing Skill Icons (`stack.app` & Skill Chips)

1. Provide a transparent theme-matched icon at `public/images/skills/<slug>.png` and a crisp 1-bit pixel CRT counterpart at `public/images/skills/<slug>-crt.png`.
2. Add or update the entry in `portfolioConfig.skills` inside `src/config/portfolio.ts`. Both `SkillsSection.tsx` and the 3D Macintosh CRT (`WorkshopDeskScene.tsx`) load `item.icon` and `item.crtIcon` automatically.

### C. Modifying 3D Hardware, Click Handlers, or Textures

1. **Textures**: Update canvas generators in `src/scene/deskTextures.ts`. Always preserve `texture.colorSpace = THREE.SRGBColorSpace` and ensure parent components dispose replaced textures in `useEffect`.
2. **Mac Screen Hit-Testing**: If moving desktop icons in `createMacScreenTexture`, update `MAC_DESKTOP_ICONS` coordinates (`deskTextures.ts`) so UV hit-testing in `handleMacScreenClick` (`WorkshopDeskScene.tsx`) stays aligned.
3. **Keyboard / Prop Interactions**: Keep `e.stopPropagation()` on nested clickable 3D meshes so desk clicks don't cascade into orbit/background handlers, and reset `document.body.style.cursor = 'auto'` on `onPointerOut`.
4. **Prevent Z-Fighting & Floating**: Check coordinates relative to `desk top y = 0.0`. Leave at least `0.004` world units separation between decals/screens and host surfaces.

### D. Swapping in External `.glb` Models (Including Optional Tripo Assets)

- Only replace a slot (`hero-desk`, `macintosh`, `keyboard`, `mouse`, `floppy-disks`, `cartridges`, `handheld-console`, `shelves`) if a real inspected `.glb` improves fidelity without breaking framing or textures.
- If using Tripo (`studio.tripo3d.ai`): never trigger paid exports or claim generation started unless confirmed in signed-in UI; always show a multi-angle greybox/preview first; verify scale, orientation, pivot, and textures once placed in `public/models/<slot>.glb`; keep the procedural `AssetSlot` fallback intact.
