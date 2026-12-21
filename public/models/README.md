# Stable 3D Asset Slots

This directory reserves stable paths for optional `.glb` overrides used by `src/scene/assetSlots.ts`:

- `hero-desk.glb`
- `macintosh.glb`
- `keyboard.glb`
- `mouse.glb`
- `floppy-disks.glb`
- `cartridges.glb`
- `handheld-console.glb`
- `shelves.glb`

Each slot defaults to `source: 'procedural'` in `src/scene/assetSlots.ts` so the workshop desk renders immediately with zero missing-file 404 requests. When an authentic `.glb` asset is placed here, flip that slot's `source` to `'glb'` in `src/scene/assetSlots.ts`.
