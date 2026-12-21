export type AssetSlotId =
  | 'hero-desk'
  | 'macintosh'
  | 'keyboard'
  | 'mouse'
  | 'floppy-disks'
  | 'cartridges'
  | 'handheld-console'
  | 'shelves';

export type AssetSlotSource = 'procedural' | 'glb';

export interface AssetSlotConfig {
  id: AssetSlotId;
  filename: string;
  url: string;
  source: AssetSlotSource;
  scale?: number;
}

/**
 * Stable reusable 3D asset slots for the late-90s Macintosh workshop desk.
 * Switch `source` to `'glb'` after placing the matching file in `public/models/`.
 */
export const ASSET_SLOTS: Record<AssetSlotId, AssetSlotConfig> = {
  'hero-desk': {
    id: 'hero-desk',
    filename: 'hero-desk.glb',
    url: '/models/hero-desk.glb',
    source: 'procedural',
    scale: 1,
  },
  macintosh: {
    id: 'macintosh',
    filename: 'macintosh.glb',
    url: '/models/macintosh.glb',
    source: 'procedural',
    scale: 1,
  },
  keyboard: {
    id: 'keyboard',
    filename: 'keyboard.glb',
    url: '/models/keyboard.glb',
    source: 'procedural',
    scale: 1,
  },
  mouse: {
    id: 'mouse',
    filename: 'mouse.glb',
    url: '/models/mouse.glb',
    source: 'procedural',
    scale: 1,
  },
  'floppy-disks': {
    id: 'floppy-disks',
    filename: 'floppy-disks.glb',
    url: '/models/floppy-disks.glb',
    source: 'procedural',
    scale: 1,
  },
  cartridges: {
    id: 'cartridges',
    filename: 'cartridges.glb',
    url: '/models/cartridges.glb',
    source: 'procedural',
    scale: 1,
  },
  'handheld-console': {
    id: 'handheld-console',
    filename: 'handheld-console.glb',
    url: '/models/handheld-console.glb',
    source: 'procedural',
    scale: 1,
  },
  shelves: {
    id: 'shelves',
    filename: 'shelves.glb',
    url: '/models/shelves.glb',
    source: 'procedural',
    scale: 1,
  },
};
