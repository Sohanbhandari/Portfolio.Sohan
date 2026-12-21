# 03 — Verification & Commands Workflow (Windows PowerShell 5.1)

Every code change must be verified before reporting completion. Remember this workspace uses **Windows PowerShell 5.1** (use `;` instead of `&&` and PowerShell cmdlets instead of POSIX grep/rm).

## 1. Typecheck & Production Build (Run Sandboxed)

```powershell
npm run typecheck; npm run build
```

Both `tsc --noEmit` and `vite build` must exit `0` with zero TypeScript or bundler errors.

## 2. Content & Constraint Hygiene Check

Verify zero leaked reference copy, unrequested roles, or banned strings in `src/` and `index.html`:

```powershell
Select-String -Path (Get-ChildItem -Recurse -File src/, index.html).FullName -Pattern "sina|gholizadeh|instructor|naaz|hubballi" -AllMatches | Select-Object Filename, LineNumber, Line
```

Expected output: **no matches**.

## 3. Live Preview Server

Local loopback port binding on Windows requires running Vite outside sandbox permissions if restricted (`127.0.0.1:5173`):

```powershell
npx vite --host 127.0.0.1 --port 5173 --strictPort
```

Verify HTTP status `200` on `http://127.0.0.1:5173/`.

## 4. Visual, Scroll, Responsive & Console Audit Checklist

Before finalizing UI or 3D changes, inspect a live WebGL-enabled headless Edge/Chromium session across:

- **Viewports**: `1440x900` (desktop), `1280x800` (laptop), `1024x768` (tablet), `768x1024` (portrait tablet), `390x844` & `360x800` (mobile). Confirm `document.documentElement.scrollWidth <= window.innerWidth` (no horizontal overflow).
- **Scroll & Reverse Scroll**: Verify `#top`, `#work`, `#about`, `#playground`, `#contact` update `Header` active link during forward scroll, reverse scroll, and direct `#anchor` navigation, and lift the matching floppy disk during `Work`.
- **Interactive Controls**:
  - Clicking the **3D keyboard** visibly depresses it and switches the Macintosh CRT into Terminal mode / cycles commands (`> whoami`, `> ls projects/`, `> cat stack.json`, `> open contact`).
  - Clicking **Macintosh CRT desktop icons** scrolls to matching sections; clicking the 3.5" drive slot or any floppy opens `CaseStudyModal`; clicking `Close` or pressing `Escape` dismisses dialogs cleanly.
  - Clicking **Contact tabs** updates both 2D panel and 3D index card box; clicking **CRT TV** cycles channels; clicking **SNES / handheld** scrolls to `#playground`.
  - Mobile `< 768px` `"Launch 3D Desk"` opens simplified 3D modal cleanly with WebGL canvas.
- **Console Cleanliness**: Zero `console.error` or uncaught `pageerror` exceptions.
