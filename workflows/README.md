# Portfolio AI Workflow

This folder is the shared engineering runbook for **any AI agent or developer** working on Sohan Bhandari's 3D portfolio website (`Portfolio.Sohan`).

## Purpose

During development, the owner finalized exact preferences around visual parity, identity boundaries, typography, 3D hardware behavior, and interactive desk behavior. Follow these files strictly before proposing or applying edits so no previous session adjustments are undone.

## Documents in This Folder

| File | What It Covers |
| :--- | :--- |
| [01-owner-decisions-and-constraints.md](./01-owner-decisions-and-constraints.md) | All session adjustments, banned copy (`Instructor`, `Sina`, `Naaz`, `Hubballi`), typography rules, and visual fidelity rules. |
| [02-project-map-and-edit-method.md](./02-project-map-and-edit-method.md) | File-by-file ownership and exact procedures for updating copy, skill icons, UI sections, 3D desk props, and `.glb` models. |
| [03-verification-and-commands.md](./03-verification-and-commands.md) | Exact Windows PowerShell 5.1 commands for `tsc`, Vite build, text hygiene checks, and live headless Edge CDP verification. |

## Standard Edit Workflow (Always Follow This Order)

1. **Read Owner Rules**: Confirm your planned change does not violate any rule in `01-owner-decisions-and-constraints.md`.
2. **Locate Exact File**: Use `02-project-map-and-edit-method.md` so content goes only into `src/config/portfolio.ts` and 3D changes preserve geometry alignment and `AssetSlot` fallbacks.
3. **Apply Minimal, Focused Edits**: Do not add unnecessary abstractions, extra buttons, HUD overlays, or unrelated refactors.
4. **Verify**: Run `03-verification-and-commands.md` checks (`npm run typecheck; npm run build`, forbidden-string search, and live preview visual check).
