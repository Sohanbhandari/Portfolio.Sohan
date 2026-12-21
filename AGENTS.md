# AI Agent Guide — Sohan Bhandari Portfolio

Before editing any file in this repository, read all documents inside [`workflows/`](./workflows/README.md):

1. [`workflows/README.md`](./workflows/README.md) — Master AI workflow index and mandatory change sequence.
2. [`workflows/01-owner-decisions-and-constraints.md`](./workflows/01-owner-decisions-and-constraints.md) — Every owner adjustment and rule established across the build session.
3. [`workflows/02-project-map-and-edit-method.md`](./workflows/02-project-map-and-edit-method.md) — Exact file ownership and step-by-step editing procedures (Content, UI, 3D Hardware, and `.glb` Asset Slots).
4. [`workflows/03-verification-and-commands.md`](./workflows/03-verification-and-commands.md) — Required Windows PowerShell typecheck, build, hygiene, and live browser checks.

## Non-Negotiable Rules at a Glance

- **Owner Identity Only**: Display **Sohan Bhandari** (`Full-Stack Developer`) and verified Sohan Bhandari links/projects only. Never leave reference template names (`Sina Gholizadeh` / `c-na.dev`) anywhere.
- **No Instructor / Teaching Copy**: Do not add `"Instructor"`, teaching history, or `Naaz` / `Hubballi` mentions anywhere.
- **No Unverified Claims**: Never fabricate emails, resume PDFs, dates, customer metrics, live demo URLs, project screenshots, or completed Playground games.
- **Single Config Source**: All portfolio copy, projects, skills, experience, playground slots, and links live in `src/config/portfolio.ts`.
- **Clean Architecture & Reference Fidelity**: Preserve the cream top bar (`Work`, `About`, `Playground`, `Contact`), split desktop layout, and late-90s Macintosh workshop desk without adding UI clutter.
- **Verify After Every Edit**: Always run `npm run typecheck; npm run build` and check the live rendered app before finishing.
