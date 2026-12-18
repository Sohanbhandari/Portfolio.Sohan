# Sohan Bhandari — Late-90s Workshop Desk Portfolio

A reference-inspired, responsive portfolio project. The visual direction should remain faithful to the supplied late-90s Macintosh workshop reference while replacing the original person's identity and content with Sohan Bhandari's verified information.

## Primary design reference

- Website: https://www.c-na.dev/
- Reference screenshots:
  - https://cms-media-proxy.tripo.page/media/730b62c8-df8f-432e-a90e-756096cc464e.png
  - https://cms-media-proxy.tripo.page/media/42abe475-0875-4681-ac14-1d602d52fa21.webp
  - https://cms-media-proxy.tripo.page/media/c8e07490-7613-41ac-ba4b-ce0492b6f5aa.webp
  - https://cms-media-proxy.tripo.page/media/557fca71-075d-48c3-a236-6042cc58229e.webp

## Owner identity

- **Name:** Sohan Bhandari
- **Role:** Full-Stack Developer & Instructor (confirm final wording)
- **GitHub:** https://github.com/Sohanbhandari
- **LinkedIn:** https://www.linkedin.com/in/sohan-bhandari-90b6912b1 (confirm this is the preferred URL before publishing)

## Design requirements

- Preserve the reference's compact cream navigation, dark panels, pixel/monospace typography, teal accents, cream cards and warm Macintosh desk scene.
- Preserve the reference's section sequence and visual hierarchy.
- Do not redesign the interface or replace the desk with a generic developer illustration.
- Make the experience scroll-driven, not a game.
- On mobile, retain the desk identity while simplifying expensive 3D rendering.
- Provide a readable non-WebGL fallback.

## Suggested page sections

1. Header
2. Hero
3. Selected Work
4. Additional Projects
5. About
6. Technical Skills
7. Experience and Achievements
8. Playground
9. Contact
10. Footer

## Project inventory to verify

The following are candidate projects from the planning brief. Verify each repository, project status, technology stack, screenshots and demo URL before publishing.

- EstateX — real-estate crowdfunding concept/platform.
- RoamRadar — collaborative travel planning.
- StackVeda — DSA learning platform.
- Sprinkster — music streaming web application.
- GPS Finder — GPS vehicle tracking.
- Odoo x KAHE Hackathon — ERP project/achievement; verify exact finalist wording and module count.
- Multi-Tenant Learning & Coaching SaaS — mark as in progress/scaffold until the implementation status is confirmed.

Do not invent performance metrics, customers, dates, awards, testimonials, employment history or live deployments.

## Central content configuration

Keep all editable content in one configuration layer, for example:

```text
src/
  config/
    portfolio.ts
  components/
  sections/
  assets/
public/
  models/
  images/
```

The central configuration should contain identity, role statement, introduction, navigation labels, projects, descriptions, dates, technology tags, skills, experience, achievements, playground entries, social links, contact information and CTA labels.

Use real screenshots supplied by the owner. Do not use unrelated generated images as if they were actual product screenshots.

## Stable 3D asset slots

Use these stable names if corresponding models are needed:

- `hero-desk.glb`
- `macintosh.glb`
- `keyboard.glb`
- `mouse.glb`
- `floppy-disks.glb`
- `cartridges.glb`
- `handheld-console.glb`
- `shelves.glb`

Reuse matching instances. Keep a fallback for every replaceable model. Do not generate a model just to fill a slot if a procedural or existing asset already works.

## Responsive and accessibility targets

Test at 1440, 1280, 1024, 768, 390 and 360 CSS pixels.

Verify:
- No horizontal overflow or clipped content.
- Semantic headings and landmarks.
- Keyboard-accessible navigation and controls.
- Visible focus indicators.
- Reduced-motion behavior.
- Useful alt text and text equivalents.
- Lazy loading and stable layout.
- WebGL fallback.
- Forward and reverse scrolling.
- Direct section navigation.
- Clean browser console and successful production build.

## Build prompt pack

See `Sohan_Bhandari_Portfolio_Prompt_Pack.pdf` for the ordered implementation prompts:

1. Build the complete portfolio.
2. Audit UI consistency.
3. Refine scroll-driven 3D.
4. Verify responsive behavior and accessibility.
5. Audit every word and link.
6. Follow the optional Tripo asset workflow only when necessary.

Run prompts in order. Do not ask the coding agent to redesign the site during an audit/refinement step.

## Owner-provided materials needed

- Existing source ZIP/repository.
- Resume PDF.
- Profile photo.
- Actual project screenshots.
- Confirmed LinkedIn URL.
- Preferred contact email (optional).
- Resume download file (optional).
- Verified project repository/demo links.
- Confirmation of project statuses and achievement wording.

## Important publishing rule

The portfolio must clearly represent Sohan Bhandari and must not retain the reference creator's name, biography, projects, contact details or social links. All claims must be traceable to owner-provided material or public project evidence.
