# Sohan Bhandari — 3D Workshop Desk Portfolio

Interactive late-90s Macintosh workshop desk portfolio built with React, TypeScript, Tailwind CSS v4, Three.js, React Three Fiber, Drei, and GSAP ScrollTrigger.

## Highlights

- **Split-Screen & Fullscreen Desk**: Persistent sticky 3D workbench paired with scrollable project, skills, experience, playground, and contact sections—plus one-click fullscreen `Explore desk` orbit mode.
- **Interactive 3D Hardware**: Clickable Macintosh CRT (`estatex.app`, desktop icon navigation, and live Terminal mode driven by the 3D keyboard), chamfered 3.5" floppy disks, CRT TV channels, Rubik's cube, console props, and synced Contact index cards.
- **Single Config Source**: Portfolio identity, projects, skills, experience, playground slots, and social links are managed centrally in `src/config/portfolio.ts`.
- **Responsive & Accessible**: Keyboard navigation, focus management, `prefers-reduced-motion` support, mobile 3D modal, animated `boot.sys` loader, and non-WebGL SVG fallback.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment

Configured for static/SPA hosting with `vercel.json` (`outputDirectory: dist`).
