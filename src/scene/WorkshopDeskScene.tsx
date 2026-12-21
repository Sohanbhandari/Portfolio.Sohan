import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { portfolioConfig, type ProjectRecord, type SkillItem } from '../config/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useWebGLSupport } from '../hooks/useWebGLSupport';
import type { ScrollSceneState } from '../hooks/useSectionScrollProgress';
import { DeskFallback } from '../components/DeskFallback';
import { DeskLoader } from '../components/DeskLoader';
import { AssetSlot } from './AssetSlot';
import { FloppyDiskItem } from './FloppyDiskItem';
import { InstancedKeycaps } from './InstancedKeycaps';
import type { ContactTabId } from '../sections/ContactSection';
import {
  MAC_DESKTOP_ICONS,
  createCassetteTexture,
  createContactCardTexture,
  createCrtTvTexture,
  createCuttingMatTexture,
  createMacScreenTexture,
  createPosterTexture,
  createRubiksFaceTexture,
} from './deskTextures';

interface WorkshopDeskProps {
  activeSection: string;
  scrollStateRef: React.MutableRefObject<ScrollSceneState>;
  activeProjectId: string | null;
  activeSkill: SkillItem;
  activeContactTab: ContactTabId;
  exploreMode: boolean;
  simplified?: boolean;
  onSelectProject: (project: ProjectRecord) => void;
  onHoverProject: (projectId: string | null) => void;
  onSelectContactTab: (tab: ContactTabId) => void;
  onToggleExploreMode: () => void;
  onExitExplore?: () => void;
  onInteractSound: () => void;
}

interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

const DEFAULT_CAMERA_PRESET: CameraPreset = {
  position: [0.04, 2.46, 6.45],
  target: [0.0, 0.98, -0.2],
};

/** Ordered keyframes synchronized with Hero (0), Work (1), About (2), Playground (3), Contact (4). */
const STAGE_KEYFRAMES: readonly CameraPreset[] = [
  DEFAULT_CAMERA_PRESET,
  { position: [1.18, 1.92, 4.78], target: [0.76, 0.92, -0.08] },
  { position: [0.6, 3.4, 3.55], target: [0.22, 0.55, 0.52] },
  { position: [-1.72, 2.24, 4.18], target: [-1.12, 0.94, -0.14] },
  { position: [1.58, 1.28, 2.52], target: [2.42, 0.34, 0.34] },
] as const;

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const CameraRig: React.FC<{
  scrollStateRef: React.MutableRefObject<ScrollSceneState>;
  exploreMode: boolean;
  cameraPresetOverride: CameraPreset | null;
  reducedMotion: boolean;
}> = ({ scrollStateRef, exploreMode, cameraPresetOverride, reducedMotion }) => {
  const { camera } = useThree();
  const lookTarget = useRef(new THREE.Vector3(...DEFAULT_CAMERA_PRESET.target));
  const desiredPos = useRef(new THREE.Vector3(...DEFAULT_CAMERA_PRESET.position));
  const desiredLook = useRef(new THREE.Vector3(...DEFAULT_CAMERA_PRESET.target));

  useFrame((state, delta) => {
    if (exploreMode && !cameraPresetOverride) return;

    if (cameraPresetOverride) {
      desiredPos.current.set(...cameraPresetOverride.position);
      desiredLook.current.set(...cameraPresetOverride.target);
    } else {
      const cursor = THREE.MathUtils.clamp(
        scrollStateRef.current.stageCursor,
        0,
        STAGE_KEYFRAMES.length - 1
      );
      const i0 = Math.floor(cursor);
      const i1 = Math.min(STAGE_KEYFRAMES.length - 1, i0 + 1);
      const alpha = cursor - i0;
      const k0 = STAGE_KEYFRAMES[i0] ?? DEFAULT_CAMERA_PRESET;
      const k1 = STAGE_KEYFRAMES[i1] ?? DEFAULT_CAMERA_PRESET;

      const px = reducedMotion ? 0 : state.pointer.x * 0.14;
      const py = reducedMotion ? 0 : state.pointer.y * 0.08;

      desiredPos.current.set(
        THREE.MathUtils.lerp(k0.position[0], k1.position[0], alpha) + px,
        THREE.MathUtils.lerp(k0.position[1], k1.position[1], alpha) + py,
        THREE.MathUtils.lerp(k0.position[2], k1.position[2], alpha)
      );
      desiredLook.current.set(
        THREE.MathUtils.lerp(k0.target[0], k1.target[0], alpha) + px * 0.3,
        THREE.MathUtils.lerp(k0.target[1], k1.target[1], alpha) + py * 0.25,
        THREE.MathUtils.lerp(k0.target[2], k1.target[2], alpha)
      );
    }

    const safeDelta = Math.min(delta, 0.05);
    const speed = reducedMotion ? 1 : 1 - Math.exp(-5.5 * safeDelta);
    camera.position.lerp(desiredPos.current, speed);
    lookTarget.current.lerp(desiredLook.current, speed);
    camera.lookAt(lookTarget.current);
  });

  return null;
};

/** Create centered chamfered 3.5" floppy shell geometry with beveled corners. */
function createFloppyBodyGeometry(): THREE.ExtrudeGeometry {
  const w = 0.56;
  const h = 0.58;
  const hw = w / 2;
  const hh = h / 2;
  const chamfer = 0.055;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh - chamfer);
  shape.lineTo(hw - chamfer, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/** Create rounded pill silhouette for SNES controller body. */
function createRoundedControllerGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const r = 0.115;
  const dx = 0.17;
  shape.absarc(-dx, 0, r, Math.PI * 0.5, Math.PI * 1.5, false);
  shape.lineTo(dx, -r);
  shape.absarc(dx, 0, r, -Math.PI * 0.5, Math.PI * 0.5, false);
  shape.lineTo(-dx, r);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.048,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  geo.center();
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createCoiledCordGeometry(): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const steps = 64;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const angle = t * Math.PI * 14;
    const x = -0.36 + Math.sin(t * Math.PI) * -0.08 + Math.cos(angle) * 0.036;
    const y = 0.09 + Math.sin(t * Math.PI) * 0.03 + Math.sin(angle) * 0.036;
    const z = 0.44 - t * 0.48;
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 72, 0.011, 8, false);
}

function createSmoothTube(
  points: Array<[number, number, number]>,
  radius = 0.011
): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(...p))
  );
  return new THREE.TubeGeometry(curve, 32, radius, 8, false);
}

/** Shared GPU geometries & materials for hardware props and cables. */
function useSharedDeskResources() {
  return useMemo(() => {
    const floppyBodyGeo = createFloppyBodyGeometry();
    const floppyShutterGeo = new THREE.BoxGeometry(0.25, 0.19, 0.04);
    const floppyShutterCutoutGeo = new THREE.BoxGeometry(0.055, 0.125, 0.042);
    const floppyLabelGeo = new THREE.PlaneGeometry(0.42, 0.305);
    const cartridgeGeo = new THREE.BoxGeometry(0.3, 0.23, 0.075);
    const shelfPlankGeo = new THREE.BoxGeometry(0.96, 0.07, 0.68);
    const controllerGeo = createRoundedControllerGeometry();
    const coiledCordGeo = createCoiledCordGeometry();
    const mouseCordGeo = createSmoothTube([
      [0.84, 0.08, 0.02],
      [1.16, 0.02, 0.32],
      [1.34, 0.02, 0.56],
      [1.48, 0.055, 0.66],
    ]);
    const controllerCordGeo = createSmoothTube([
      [-1.42, 0.06, 0.16],
      [-1.4, 0.02, 0.29],
      [-1.4, 0.035, 0.42],
    ]);
    const jumperRedGeo = createSmoothTube(
      [
        [-1.36, 0.04, 1.05],
        [-1.28, 0.16, 1.18],
        [-1.16, 0.04, 1.32],
      ],
      0.007
    );
    const jumperTealGeo = createSmoothTube(
      [
        [-1.42, 0.04, 1.1],
        [-1.34, 0.18, 1.24],
        [-1.2, 0.04, 1.36],
      ],
      0.007
    );

    const floppyBodyMat = new THREE.MeshStandardMaterial({
      color: '#1b1a19',
      roughness: 0.52,
    });
    const floppyShutterMat = new THREE.MeshStandardMaterial({
      color: '#d0d0d4',
      metalness: 0.72,
      roughness: 0.26,
    });
    const floppyCutoutMat = new THREE.MeshStandardMaterial({
      color: '#121212',
      roughness: 0.85,
    });
    const beigeMat = new THREE.MeshStandardMaterial({
      color: '#d3c8b2',
      roughness: 0.58,
    });
    const beigeDarkMat = new THREE.MeshStandardMaterial({
      color: '#b7ab94',
      roughness: 0.64,
    });
    const woodShelfMat = new THREE.MeshStandardMaterial({
      color: '#9c7852',
      roughness: 0.78,
    });

    return {
      floppyBodyGeo,
      floppyShutterGeo,
      floppyShutterCutoutGeo,
      floppyLabelGeo,
      cartridgeGeo,
      shelfPlankGeo,
      controllerGeo,
      coiledCordGeo,
      mouseCordGeo,
      controllerCordGeo,
      jumperRedGeo,
      jumperTealGeo,
      floppyBodyMat,
      floppyShutterMat,
      floppyCutoutMat,
      beigeMat,
      beigeDarkMat,
      woodShelfMat,
    };
  }, []);
}

const scrollToAnchor = (
  id: string,
  reducedMotion: boolean,
  onExitExplore?: () => void
) => {
  if (onExitExplore) {
    onExitExplore();
  }
  window.requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  });
};

const WorkshopHardware: React.FC<{
  activeSection: string;
  scrollStateRef: React.MutableRefObject<ScrollSceneState>;
  activeProjectId: string | null;
  activeSkill: SkillItem;
  activeContactTab: ContactTabId;
  reducedMotion: boolean;
  onSelectProject: (project: ProjectRecord) => void;
  onHoverProject: (projectId: string | null) => void;
  onSelectContactTab: (tab: ContactTabId) => void;
  onExitExplore?: () => void;
  onInteractSound: () => void;
}> = ({
  activeSection,
  scrollStateRef,
  activeProjectId,
  activeSkill,
  activeContactTab,
  reducedMotion,
  onSelectProject,
  onHoverProject,
  onSelectContactTab,
  onExitExplore,
  onInteractSound,
}) => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalCmdIndex, setTerminalCmdIndex] = useState(0);
  const [crtChannel, setCrtChannel] = useState<'standby' | 'dev' | 'bars'>(
    'standby'
  );
  const [rubiksYaw, setRubiksYaw] = useState(0.18);
  const [botNod, setBotNod] = useState(0);
  const [loadedSkillImg, setLoadedSkillImg] = useState<HTMLImageElement | null>(
    null
  );

  const crtTvScreenMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const macScreenMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const rubiksRef = useRef<THREE.Group | null>(null);
  const botHeadRef = useRef<THREE.Group | null>(null);
  const keyPressRef = useRef(0);
  const keyboardGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setLoadedSkillImg(img);
    };
    img.onerror = () => {
      if (!cancelled) setLoadedSkillImg(null);
    };
    img.src = activeSkill.crtIcon;
    return () => {
      cancelled = true;
    };
  }, [activeSkill.crtIcon]);

  const shared = useSharedDeskResources();

  useEffect(() => {
    return () => {
      shared.floppyBodyGeo.dispose();
      shared.floppyShutterGeo.dispose();
      shared.floppyShutterCutoutGeo.dispose();
      shared.floppyLabelGeo.dispose();
      shared.cartridgeGeo.dispose();
      shared.shelfPlankGeo.dispose();
      shared.controllerGeo.dispose();
      shared.coiledCordGeo.dispose();
      shared.mouseCordGeo.dispose();
      shared.controllerCordGeo.dispose();
      shared.jumperRedGeo.dispose();
      shared.jumperTealGeo.dispose();
      shared.floppyBodyMat.dispose();
      shared.floppyShutterMat.dispose();
      shared.floppyCutoutMat.dispose();
      shared.beigeMat.dispose();
      shared.beigeDarkMat.dispose();
      shared.woodShelfMat.dispose();
    };
  }, [shared]);

  const activeProject = useMemo(
    () => portfolioConfig.projects.find((p) => p.id === activeProjectId) ?? null,
    [activeProjectId]
  );

  const cuttingMatTex = useMemo(() => createCuttingMatTexture(), []);
  const posterLeftTex = useMemo(() => createPosterTexture('left'), []);
  const posterCenterTex = useMemo(() => createPosterTexture('center'), []);
  const posterRightTex = useMemo(() => createPosterTexture('right'), []);
  const cassetteTex = useMemo(() => createCassetteTexture(), []);
  const crtTvTex = useMemo(() => createCrtTvTexture(crtChannel), [crtChannel]);
  const rubiksFrontTex = useMemo(
    () =>
      createRubiksFaceTexture([
        '#c8372d',
        '#c8372d',
        '#f7f4ea',
        '#2563eb',
        '#f3c77a',
        '#c8372d',
        '#f7f4ea',
        '#2563eb',
        '#2f855a',
      ]),
    []
  );
  const rubiksSideTex = useMemo(
    () =>
      createRubiksFaceTexture([
        '#2563eb',
        '#f7f4ea',
        '#2563eb',
        '#2f855a',
        '#2563eb',
        '#f3c77a',
        '#c8372d',
        '#2563eb',
        '#f7f4ea',
      ]),
    []
  );
  const rubiksTopTex = useMemo(
    () =>
      createRubiksFaceTexture([
        '#f7f4ea',
        '#f3c77a',
        '#f7f4ea',
        '#f7f4ea',
        '#f7f4ea',
        '#2563eb',
        '#f3c77a',
        '#f7f4ea',
        '#c8372d',
      ]),
    []
  );
  const contactCardTex = useMemo(
    () =>
      createContactCardTexture(
        activeContactTab,
        portfolioConfig.social.linkedin.handle,
        portfolioConfig.social.github.handle,
        portfolioConfig.contact.email,
        portfolioConfig.contact.resumeUrl
      ),
    [activeContactTab]
  );
  const macScreenTex = useMemo(
    () =>
      createMacScreenTexture({
        activeSection,
        activeProject,
        terminalOpen,
        terminalCmdIndex,
        activeSkill,
        activeSkillImage: loadedSkillImg,
        activeContactTab,
      }),
    [
      activeSection,
      activeProject,
      terminalOpen,
      terminalCmdIndex,
      activeSkill,
      loadedSkillImg,
      activeContactTab,
    ]
  );

  useEffect(() => {
    return () => {
      cuttingMatTex.dispose();
      posterLeftTex.dispose();
      posterCenterTex.dispose();
      posterRightTex.dispose();
      cassetteTex.dispose();
      rubiksFrontTex.dispose();
      rubiksSideTex.dispose();
      rubiksTopTex.dispose();
    };
  }, [
    cuttingMatTex,
    posterLeftTex,
    posterCenterTex,
    posterRightTex,
    cassetteTex,
    rubiksFrontTex,
    rubiksSideTex,
    rubiksTopTex,
  ]);

  useEffect(() => () => crtTvTex.dispose(), [crtTvTex]);
  useEffect(() => () => macScreenTex.dispose(), [macScreenTex]);
  useEffect(() => () => contactCardTex.dispose(), [contactCardTex]);

  useFrame((_, delta) => {
    const { weights } = scrollStateRef.current;
    if (crtTvScreenMatRef.current) {
      crtTvScreenMatRef.current.emissiveIntensity =
        0.38 + weights.playground * 0.45;
    }
    if (macScreenMatRef.current) {
      macScreenMatRef.current.emissiveIntensity =
        0.32 + (weights.work + weights.contact) * 0.14;
    }

    const safeDelta = Math.min(delta, 0.05);
    const lerpSpeed = reducedMotion ? 1 : Math.min(1, safeDelta * 8);
    if (rubiksRef.current) {
      rubiksRef.current.rotation.y = THREE.MathUtils.lerp(
        rubiksRef.current.rotation.y,
        rubiksYaw,
        lerpSpeed
      );
    }
    if (botHeadRef.current) {
      botHeadRef.current.rotation.z = THREE.MathUtils.lerp(
        botHeadRef.current.rotation.z,
        botNod,
        lerpSpeed
      );
    }
    if (keyboardGroupRef.current && keyPressRef.current > 0.0005) {
      keyPressRef.current = THREE.MathUtils.lerp(
        keyPressRef.current,
        0,
        Math.min(1, safeDelta * 12)
      );
      keyboardGroupRef.current.position.y = 0.06 - keyPressRef.current * 0.028;
    }
  });

  const handleMacScreenClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onInteractSound();

    if (e.uv) {
      const xPx = e.uv.x * 512;
      const yPx = (1 - e.uv.y) * 384;

      // Left desktop icons hitboxes
      if (xPx >= 8 && xPx <= 84) {
        const hit = MAC_DESKTOP_ICONS.find(
          (icon) => yPx >= icon.y - 6 && yPx <= icon.y + 52
        );
        if (hit) {
          setTerminalOpen(false);
          scrollToAnchor(hit.id, reducedMotion, onExitExplore);
          return;
        }
      }

      // Top menu bar jump to top
      if (yPx <= 28) {
        scrollToAnchor('top', reducedMotion, onExitExplore);
        return;
      }

      // Trash bottom-right waves the workshop robot
      if (xPx >= 442 && yPx >= 306) {
        setBotNod((prev) => (prev === 0 ? 0.16 : 0));
        return;
      }

      // Close square or explicit TERMINAL button inside project view
      if (
        (xPx >= 110 && xPx <= 134 && yPx >= 56 && yPx <= 78) ||
        (activeProject && !terminalOpen && xPx >= 332 && xPx <= 450 && yPx >= 236 && yPx <= 280)
      ) {
        setTerminalOpen((prev) => !prev);
        return;
      }
    }

    if (activeProject && !terminalOpen) {
      onSelectProject(activeProject);
      return;
    }

    setTerminalOpen((prev) => !prev);
  };

  const handleContactCardAction = () => {
    onInteractSound();
    if (activeContactTab === 'linkedin') {
      window.open(portfolioConfig.social.linkedin.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (activeContactTab === 'github') {
      window.open(portfolioConfig.social.github.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (activeContactTab === 'email' && portfolioConfig.contact.email) {
      window.location.href = `mailto:${portfolioConfig.contact.email}`;
      return;
    }
    if (activeContactTab === 'resume' && portfolioConfig.contact.resumeUrl) {
      window.open(portfolioConfig.contact.resumeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const order: ContactTabId[] = ['linkedin', 'github', 'email', 'resume'];
    const next =
      order[(order.indexOf(activeContactTab) + 1) % order.length] ?? 'linkedin';
    onSelectContactTab(next);
  };

  const setPointerCursor = (enabled: boolean) => {
    document.body.classList.toggle('mac-hover-interactive', enabled);
  };

  return (
    <group>
      {/* Slot 1: hero-desk.glb (Desk slab, wall, cutting mat, framed posters, breadboard, Rubik's, cassette, contact caddy) */}
      <AssetSlot
        slotId="hero-desk"
        fallback={
          <group>
            {/* Dark walnut desktop slab (top face y = 0.0) */}
            <mesh position={[0, -0.06, 0.2]} receiveShadow>
              <boxGeometry args={[9.8, 0.12, 3.9]} />
              <meshStandardMaterial color="#3c2516" roughness={0.76} />
            </mesh>

            {/* Warm plaster workshop back wall (wide enough for panoramic fullscreen Explore mode) */}
            <mesh position={[0, 2.2, -1.62]} receiveShadow>
              <boxGeometry args={[14.5, 6.2, 0.14]} />
              <meshStandardMaterial color="#7d5e47" roughness={0.9} />
            </mesh>

            {/* Self-healing green cutting mat */}
            <mesh
              position={[0.08, 0.004, 0.56]}
              rotation={[-Math.PI / 2, 0, 0]}
              receiveShadow
            >
              <planeGeometry args={[3.95, 2.15]} />
              <meshStandardMaterial map={cuttingMatTex} roughness={0.86} />
            </mesh>

            {/* Three framed workshop posters with crisp matboard & frame rails */}
            {[
              {
                pos: [-1.46, 2.24, -1.51] as [number, number, number],
                tex: posterLeftTex,
                targetId: 'about',
              },
              {
                pos: [0.04, 2.3, -1.51] as [number, number, number],
                tex: posterCenterTex,
                targetId: 'work',
              },
              {
                pos: [1.54, 2.24, -1.51] as [number, number, number],
                tex: posterRightTex,
                targetId: 'playground',
              },
            ].map((poster, i) => (
              <group
                key={i}
                position={poster.pos}
                onClick={(e) => {
                  e.stopPropagation();
                  onInteractSound();
                  scrollToAnchor(poster.targetId, reducedMotion, onExitExplore);
                }}
                onPointerOver={() => setPointerCursor(true)}
                onPointerOut={() => setPointerCursor(false)}
              >
                <mesh castShadow>
                  <boxGeometry args={[1.06, 1.32, 0.045]} />
                  <meshStandardMaterial color="#181614" roughness={0.55} />
                </mesh>
                {/* Clean artwork plane proud of backing (no z-fighting) */}
                <mesh position={[0, 0, 0.026]}>
                  <planeGeometry args={[0.93, 1.19]} />
                  <meshStandardMaterial map={poster.tex} roughness={0.78} />
                </mesh>
              </group>
            ))}

            {/* Electronics breadboard + microcontroller PCB + arched jumper wires */}
            <group position={[-1.44, 0.024, 1.06]} rotation={[0, 0.34, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.42, 0.036, 0.24]} />
                <meshStandardMaterial color="#ece7dc" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.02, -0.095]}>
                <boxGeometry args={[0.38, 0.004, 0.01]} />
                <meshStandardMaterial color="#b3261e" />
              </mesh>
              <mesh position={[0, 0.02, 0.095]}>
                <boxGeometry args={[0.38, 0.004, 0.01]} />
                <meshStandardMaterial color="#007070" />
              </mesh>
            </group>
            <group position={[-1.12, 0.022, 1.38]} rotation={[0, -0.22, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.34, 0.032, 0.23]} />
                <meshStandardMaterial color="#1d5496" roughness={0.44} />
              </mesh>
              <mesh position={[0.1, 0.025, 0]} castShadow>
                <boxGeometry args={[0.11, 0.022, 0.09]} />
                <meshStandardMaterial color="#cfd2d4" metalness={0.65} roughness={0.28} />
              </mesh>
              <mesh position={[-0.04, 0.02, 0]}>
                <boxGeometry args={[0.12, 0.01, 0.07]} />
                <meshStandardMaterial color="#191919" roughness={0.5} />
              </mesh>
            </group>
            <mesh geometry={shared.jumperRedGeo} castShadow>
              <meshStandardMaterial color="#b3261e" roughness={0.4} />
            </mesh>
            <mesh geometry={shared.jumperTealGeo} castShadow>
              <meshStandardMaterial color="#008080" roughness={0.4} />
            </mesh>

            {/* Interactive Rubik's Cube (click to quarter-turn spin) */}
            <group
              ref={rubiksRef}
              position={[-0.84, 0.13, -0.14]}
              rotation={[0, rubiksYaw, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onInteractSound();
                setRubiksYaw((prev) => prev + Math.PI / 2);
              }}
              onPointerOver={() => setPointerCursor(true)}
              onPointerOut={() => setPointerCursor(false)}
            >
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.256, 0.256, 0.256]} />
                <meshStandardMaterial color="#141414" roughness={0.38} />
              </mesh>
              <mesh position={[0, 0, 0.131]}>
                <planeGeometry args={[0.232, 0.232]} />
                <meshStandardMaterial map={rubiksFrontTex} />
              </mesh>
              <mesh position={[0.131, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[0.232, 0.232]} />
                <meshStandardMaterial map={rubiksSideTex} />
              </mesh>
              <mesh position={[-0.131, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
                <planeGeometry args={[0.232, 0.232]} />
                <meshStandardMaterial map={rubiksSideTex} />
              </mesh>
              <mesh position={[0, 0.131, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.232, 0.232]} />
                <meshStandardMaterial map={rubiksTopTex} />
              </mesh>
            </group>

            {/* Cassette Tape (click scrolls smoothly to Work / audio) */}
            <group
              position={[0.12, 0.032, 1.42]}
              rotation={[0, 0.06, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onInteractSound();
                scrollToAnchor('work', reducedMotion, onExitExplore);
              }}
              onPointerOver={() => setPointerCursor(true)}
              onPointerOut={() => setPointerCursor(false)}
            >
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.52, 0.056, 0.32]} />
                <meshStandardMaterial color="#1e1d1c" roughness={0.48} />
              </mesh>
              <mesh position={[0, 0.031, -0.008]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.45, 0.23]} />
                <meshStandardMaterial map={cassetteTex} roughness={0.6} />
              </mesh>
            </group>

            {/* Sculpted Hollowed Contact Index-Card Box (synchronized with Contact section & tabs) */}
            <group position={[2.48, 0.0, 0.4]} rotation={[0, -0.48, 0]}>
              {/* Tray base floor */}
              <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.88, 0.04, 0.52]} />
                <meshStandardMaterial color="#1d1a17" roughness={0.58} />
              </mesh>
              {/* Left & Right side walls */}
              <mesh position={[-0.42, 0.13, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.04, 0.22, 0.52]} />
                <meshStandardMaterial color="#1d1a17" roughness={0.58} />
              </mesh>
              <mesh position={[0.42, 0.13, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.04, 0.22, 0.52]} />
                <meshStandardMaterial color="#1d1a17" roughness={0.58} />
              </mesh>
              {/* Rear & Lower Front walls */}
              <mesh position={[0, 0.13, -0.24]} castShadow receiveShadow>
                <boxGeometry args={[0.88, 0.22, 0.04]} />
                <meshStandardMaterial color="#1d1a17" roughness={0.58} />
              </mesh>
              <mesh position={[0, 0.085, 0.24]} castShadow receiveShadow>
                <boxGeometry args={[0.88, 0.13, 0.04]} />
                <meshStandardMaterial color="#1d1a17" roughness={0.58} />
              </mesh>

              {/* Stacked rear divider cards */}
              {([-0.14, -0.07] as const).map((cz, idx) => (
                <mesh
                  key={cz}
                  position={[0, 0.26, cz]}
                  rotation={[-0.08, 0, 0]}
                  castShadow
                >
                  <boxGeometry args={[0.76, 0.38, 0.012]} />
                  <meshStandardMaterial
                    color={idx === 0 ? '#dfd7c3' : '#ebe4d3'}
                    roughness={0.8}
                  />
                </mesh>
              ))}

              {/* Active clickable front index card + offset folder tabs */}
              <group
                position={[0, 0.29, 0.04]}
                rotation={[-0.1, 0, 0]}
              >
                {(
                  [
                    ['linkedin', -0.28, '#007070'],
                    ['github', -0.095, '#5fb8b8'],
                    ['email', 0.095, '#d46a28'],
                    ['resume', 0.28, '#dddddd'],
                  ] as const
                ).map(([tabId, tx, color]) => {
                  const isSelected = activeContactTab === tabId;
                  return (
                    <mesh
                      key={tabId}
                      position={[tx, isSelected ? 0.265 : 0.24, -0.008]}
                      onClick={(e) => {
                        e.stopPropagation();
                        onInteractSound();
                        onSelectContactTab(tabId);
                      }}
                      onPointerOver={() => setPointerCursor(true)}
                      onPointerOut={() => setPointerCursor(false)}
                    >
                      <boxGeometry args={[0.17, isSelected ? 0.065 : 0.048, 0.014]} />
                      <meshStandardMaterial color={color} roughness={0.5} />
                    </mesh>
                  );
                })}

                <mesh
                  castShadow
                  onClick={(e) => {
                    e.stopPropagation();
                    handleContactCardAction();
                  }}
                  onPointerOver={() => setPointerCursor(true)}
                  onPointerOut={() => setPointerCursor(false)}
                >
                  <boxGeometry args={[0.78, 0.44, 0.016]} />
                  <meshStandardMaterial color="#f4efe1" roughness={0.78} />
                </mesh>
                {/* Text label plane offset +0.013 cleanly ahead of card surface */}
                <mesh position={[0, 0, 0.013]}>
                  <planeGeometry args={[0.75, 0.415]} />
                  <meshStandardMaterial map={contactCardTex} roughness={0.74} />
                </mesh>
              </group>
            </group>
          </group>
        }
      />

      {/* Slot 2: macintosh.glb (Two-piece beveled housing, recessed CRT, clickable desktop icons & floppy slot) */}
      <AssetSlot
        slotId="macintosh"
        fallback={
          <group position={[0.1, 0.0, -0.46]}>
            {/* Main rear housing cabinet */}
            <mesh
              position={[0, 0.72, -0.06]}
              material={shared.beigeMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[1.44, 1.44, 1.06]} />
            </mesh>
            {/* Front faceplate bezel with subtle step */}
            <mesh
              position={[0, 0.72, 0.49]}
              material={shared.beigeMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[1.46, 1.44, 0.14]} />
            </mesh>
            {/* CRT outer recessed bezel surround */}
            <mesh
              position={[0, 0.96, 0.56]}
              material={shared.beigeDarkMat}
              castShadow
            >
              <boxGeometry args={[1.22, 0.84, 0.04]} />
            </mesh>
            {/* Dark inner monitor frame border */}
            <mesh position={[0, 0.96, 0.583]}>
              <boxGeometry args={[1.08, 0.76, 0.016]} />
              <meshStandardMaterial color="#23201c" roughness={0.7} />
            </mesh>

            {/* Interactive Macintosh CRT Screen */}
            <mesh
              position={[0, 0.96, 0.594]}
              onClick={handleMacScreenClick}
              onPointerOver={() => setPointerCursor(true)}
              onPointerOut={() => setPointerCursor(false)}
            >
              <planeGeometry args={[1.02, 0.72]} />
              <meshStandardMaterial
                ref={macScreenMatRef}
                map={macScreenTex}
                emissive="#1a4e4e"
                emissiveIntensity={0.35}
                roughness={0.22}
              />
            </mesh>

            {/* 3.5" Floppy drive housing + slot (clickable to open active/featured project!) */}
            <group
              position={[0.26, 0.4, 0.565]}
              onClick={(e) => {
                e.stopPropagation();
                onInteractSound();
                const target = activeProject ?? portfolioConfig.projects[0];
                if (target) onSelectProject(target);
              }}
              onPointerOver={() => setPointerCursor(true)}
              onPointerOut={() => setPointerCursor(false)}
            >
              <mesh material={shared.beigeDarkMat}>
                <boxGeometry args={[0.56, 0.09, 0.015]} />
              </mesh>
              <mesh position={[0, 0, 0.01]}>
                <boxGeometry args={[0.48, 0.036, 0.014]} />
                <meshStandardMaterial color="#181715" roughness={0.75} />
              </mesh>
            </group>

            {/* Classic rainbow badge / Teal Mac badge (clickable to toggle terminal) */}
            <group
              position={[-0.48, 0.23, 0.565]}
              onClick={(e) => {
                e.stopPropagation();
                onInteractSound();
                setTerminalOpen((prev) => !prev);
              }}
              onPointerOver={() => setPointerCursor(true)}
              onPointerOut={() => setPointerCursor(false)}
            >
              <mesh material={shared.beigeDarkMat}>
                <boxGeometry args={[0.095, 0.105, 0.012]} />
              </mesh>
              <mesh position={[0, 0, 0.008]}>
                <boxGeometry args={[0.068, 0.075, 0.008]} />
                <meshStandardMaterial color="#007070" roughness={0.4} />
              </mesh>
            </group>

            {/* Top case cooling grille slots */}
            {[-0.42, -0.32, -0.22, 0.22, 0.32, 0.42].map((vx) => (
              <mesh key={vx} position={[vx, 1.445, -0.1]}>
                <boxGeometry args={[0.04, 0.012, 0.68]} />
                <meshStandardMaterial color="#9e947e" roughness={0.8} />
              </mesh>
            ))}
          </group>
        }
      />

      {/* Slot 3: keyboard.glb (Helical coiled cord + sloped ergonomic chassis + recessed keywell + clickable keys) */}
      <AssetSlot
        slotId="keyboard"
        fallback={
          <group>
            <mesh
              geometry={shared.coiledCordGeo}
              material={shared.beigeMat}
              castShadow
            />
            <group
              ref={keyboardGroupRef}
              position={[0.1, 0.06, 0.84]}
              rotation={[0.09, 0, 0]}
              onClick={(e) => {
                e.stopPropagation();
                keyPressRef.current = 1;
                onInteractSound();
                if (terminalOpen) {
                  setTerminalCmdIndex((idx) => idx + 1);
                } else {
                  setTerminalOpen(true);
                }
              }}
              onPointerOver={() => setPointerCursor(true)}
              onPointerOut={() => setPointerCursor(false)}
            >
              {/* Main angled deck */}
              <mesh material={shared.beigeMat} castShadow receiveShadow>
                <boxGeometry args={[1.94, 0.088, 0.72]} />
              </mesh>
              {/* Recessed keywell floor */}
              <mesh position={[0, 0.036, 0.02]}>
                <boxGeometry args={[1.82, 0.022, 0.6]} />
                <meshStandardMaterial color="#3c3730" roughness={0.78} />
              </mesh>
              <InstancedKeycaps />
            </group>
          </group>
        }
      />

      {/* Slot 4: mouse.glb (Smooth routed ADB cord + beveled wedge mouse) */}
      <AssetSlot
        slotId="mouse"
        fallback={
          <group>
            <mesh
              geometry={shared.mouseCordGeo}
              material={shared.beigeDarkMat}
              castShadow
            />
            <group
              position={[1.5, 0.055, 0.9]}
              rotation={[0, -0.14, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onInteractSound();
                scrollToAnchor('work', reducedMotion, onExitExplore);
              }}
              onPointerOver={() => setPointerCursor(true)}
              onPointerOut={() => setPointerCursor(false)}
            >
              <mesh material={shared.beigeMat} castShadow receiveShadow>
                <boxGeometry args={[0.32, 0.1, 0.48]} />
              </mesh>
              <mesh position={[0, 0.053, -0.11]} castShadow>
                <boxGeometry args={[0.25, 0.024, 0.19]} />
                <meshStandardMaterial color="#b7ab94" roughness={0.5} />
              </mesh>
            </group>
          </group>
        }
      />

      {/* Slot 5: floppy-disks.glb (Open-front slotted orange caddy + chamfered 3.5" project disks) */}
      <AssetSlot
        slotId="floppy-disks"
        fallback={
          <group position={[1.72, 0.0, -0.16]} rotation={[0, -0.42, 0]}>
            {/* Caddy tray floor */}
            <mesh position={[0, 0.03, 0.05]} castShadow receiveShadow>
              <boxGeometry args={[0.72, 0.06, 0.96]} />
              <meshStandardMaterial color="#d46a28" roughness={0.46} />
            </mesh>
            {/* Left, right, rear, and low front caddy walls */}
            <mesh position={[-0.33, 0.17, 0.05]} castShadow receiveShadow>
              <boxGeometry args={[0.06, 0.24, 0.96]} />
              <meshStandardMaterial color="#d46a28" roughness={0.46} />
            </mesh>
            <mesh position={[0.33, 0.17, 0.05]} castShadow receiveShadow>
              <boxGeometry args={[0.06, 0.24, 0.96]} />
              <meshStandardMaterial color="#d46a28" roughness={0.46} />
            </mesh>
            <mesh position={[0, 0.17, -0.4]} castShadow receiveShadow>
              <boxGeometry args={[0.72, 0.24, 0.06]} />
              <meshStandardMaterial color="#d46a28" roughness={0.46} />
            </mesh>
            <mesh position={[0, 0.09, 0.5]} castShadow receiveShadow>
              <boxGeometry args={[0.72, 0.1, 0.06]} />
              <meshStandardMaterial color="#d46a28" roughness={0.46} />
            </mesh>

            {portfolioConfig.projects.map((project, idx) => (
              <FloppyDiskItem
                key={project.id}
                project={project}
                slotIndex={idx}
                isActive={activeProjectId === project.id}
                reducedMotion={reducedMotion}
                bodyGeo={shared.floppyBodyGeo}
                shutterGeo={shared.floppyShutterGeo}
                shutterCutoutGeo={shared.floppyShutterCutoutGeo}
                labelGeo={shared.floppyLabelGeo}
                bodyMat={shared.floppyBodyMat}
                shutterMat={shared.floppyShutterMat}
                shutterCutoutMat={shared.floppyCutoutMat}
                onSelect={() => {
                  onInteractSound();
                  onSelectProject(project);
                }}
                onHover={(hovering) =>
                  onHoverProject(hovering ? project.id : null)
                }
              />
            ))}
          </group>
        }
      />

      {/* Slot 6: cartridges.glb (Sculpted SNES console, rounded pill controller & cartridge rack — clicks jump to Playground) */}
      <AssetSlot
        slotId="cartridges"
        fallback={
          <group
            onClick={(e) => {
              e.stopPropagation();
              onInteractSound();
              scrollToAnchor('playground', reducedMotion, onExitExplore);
            }}
            onPointerOver={() => setPointerCursor(true)}
            onPointerOut={() => setPointerCursor(false)}
          >
            {/* SNES Base Console */}
            <group position={[-1.56, 0.09, -0.2]} rotation={[0, 0.24, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.88, 0.18, 0.72]} />
                <meshStandardMaterial color="#c9c2b8" roughness={0.58} />
              </mesh>
              <mesh position={[0, 0.1, -0.02]} castShadow>
                <boxGeometry args={[0.76, 0.045, 0.6]} />
                <meshStandardMaterial color="#9c958c" roughness={0.54} />
              </mesh>
              {/* Inserted top cartridge + slot */}
              <mesh position={[0, 0.145, -0.1]} castShadow>
                <boxGeometry args={[0.46, 0.075, 0.12]} />
                <meshStandardMaterial color="#585450" roughness={0.55} />
              </mesh>
              {/* Power & Reset toggles */}
              <mesh position={[-0.22, 0.13, 0.15]}>
                <boxGeometry args={[0.1, 0.02, 0.08]} />
                <meshStandardMaterial color="#5b579c" roughness={0.45} />
              </mesh>
              <mesh position={[0.22, 0.13, 0.15]}>
                <boxGeometry args={[0.09, 0.02, 0.08]} />
                <meshStandardMaterial color="#5b579c" roughness={0.45} />
              </mesh>
            </group>

            <mesh geometry={shared.controllerCordGeo} castShadow>
              <meshStandardMaterial color="#252321" roughness={0.6} />
            </mesh>

            {/* Rounded Dog-Bone SNES Controller */}
            <group position={[-1.42, 0.042, 0.52]} rotation={[0, 0.14, 0]}>
              <mesh geometry={shared.controllerGeo} castShadow receiveShadow>
                <meshStandardMaterial color="#d4cec4" roughness={0.52} />
              </mesh>
              <mesh position={[-0.16, 0.036, 0]}>
                <boxGeometry args={[0.1, 0.018, 0.032]} />
                <meshStandardMaterial color="#232221" />
              </mesh>
              <mesh position={[-0.16, 0.036, 0]}>
                <boxGeometry args={[0.032, 0.018, 0.1]} />
                <meshStandardMaterial color="#232221" />
              </mesh>
              <mesh position={[0.15, 0.036, -0.028]}>
                <cylinderGeometry args={[0.024, 0.024, 0.018, 12]} />
                <meshStandardMaterial color="#007070" />
              </mesh>
              <mesh position={[0.2, 0.036, 0.02]}>
                <cylinderGeometry args={[0.024, 0.024, 0.018, 12]} />
                <meshStandardMaterial color="#b3261e" />
              </mesh>
              <mesh position={[0.1, 0.036, 0.02]}>
                <cylinderGeometry args={[0.024, 0.024, 0.018, 12]} />
                <meshStandardMaterial color="#2563eb" />
              </mesh>
              <mesh position={[0.15, 0.036, 0.068]}>
                <cylinderGeometry args={[0.024, 0.024, 0.018, 12]} />
                <meshStandardMaterial color="#d9b744" />
              </mesh>
            </group>

            {/* Open Cartridge Holder & 3 Cartridges */}
            <group position={[-2.2, 0.09, 0.44]} rotation={[0, 0.34, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.38, 0.18, 0.72]} />
                <meshStandardMaterial color="#e0dbd0" roughness={0.62} />
              </mesh>
              {[-0.2, 0, 0.2].map((zOff, i) => (
                <mesh
                  key={i}
                  position={[0, 0.16, zOff]}
                  geometry={shared.cartridgeGeo}
                  castShadow
                >
                  <meshStandardMaterial
                    color={i === 0 ? '#5b6b7a' : i === 1 ? '#4a6856' : '#7a5248'}
                    roughness={0.58}
                  />
                </mesh>
              ))}
            </group>
          </group>
        }
      />

      {/* Slot 7: handheld-console.glb (Yellow Pixel Pocket handheld — clickable -> Playground) */}
      <AssetSlot
        slotId="handheld-console"
        fallback={
          <group
            position={[1.88, 0.052, 1.32]}
            rotation={[0, -0.42, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onInteractSound();
              scrollToAnchor('playground', reducedMotion, onExitExplore);
            }}
            onPointerOver={() => setPointerCursor(true)}
            onPointerOut={() => setPointerCursor(false)}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.42, 0.095, 0.68]} />
              <meshStandardMaterial color="#dbb643" roughness={0.46} />
            </mesh>
            <mesh position={[0, 0.05, -0.14]}>
              <boxGeometry args={[0.33, 0.014, 0.28]} />
              <meshStandardMaterial color="#272825" roughness={0.42} />
            </mesh>
            <mesh position={[0, 0.06, -0.14]}>
              <boxGeometry args={[0.24, 0.008, 0.2]} />
              <meshStandardMaterial
                color="#798c48"
                emissive="#475427"
                emissiveIntensity={0.28}
              />
            </mesh>
            <mesh position={[-0.1, 0.053, 0.12]}>
              <boxGeometry args={[0.1, 0.018, 0.032]} />
              <meshStandardMaterial color="#181818" />
            </mesh>
            <mesh position={[-0.1, 0.053, 0.12]}>
              <boxGeometry args={[0.032, 0.018, 0.1]} />
              <meshStandardMaterial color="#181818" />
            </mesh>
            <mesh position={[0.08, 0.053, 0.14]}>
              <cylinderGeometry args={[0.025, 0.025, 0.016, 12]} />
              <meshStandardMaterial color="#9e2438" />
            </mesh>
            <mesh position={[0.14, 0.053, 0.09]}>
              <cylinderGeometry args={[0.025, 0.025, 0.016, 12]} />
              <meshStandardMaterial color="#9e2438" />
            </mesh>
          </group>
        }
      />

      {/* Slot 8: shelves.glb (Open-frame Left CRT Cart + Framed Right Shelf with Grounded Books & Robot) */}
      <AssetSlot
        slotId="shelves"
        fallback={
          <group>
            {/* Left CRT TV on Open-Frame 4-Leg Wooden Media Cart */}
            <group position={[-2.48, 0.0, -0.84]} rotation={[0, 0.34, 0]}>
              {/* 4 cart legs resting cleanly at y = 0.0 */}
              {(
                [
                  [-0.4, -0.32],
                  [0.4, -0.32],
                  [-0.4, 0.32],
                  [0.4, 0.32],
                ] as const
              ).map(([lx, lz], idx) => (
                <mesh
                  key={idx}
                  position={[lx, 0.28, lz]}
                  material={shared.woodShelfMat}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[0.07, 0.56, 0.07]} />
                </mesh>
              ))}
              {/* Cart top & bottom shelves */}
              <mesh
                position={[0, 0.56, 0]}
                material={shared.woodShelfMat}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[0.92, 0.06, 0.76]} />
              </mesh>
              <mesh
                position={[0, 0.14, 0]}
                material={shared.woodShelfMat}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[0.9, 0.05, 0.74]} />
              </mesh>

              {/* CRT TV unit resting cleanly on top shelf at y = 0.59 */}
              <group
                position={[0, 0.96, 0]}
                onClick={(e) => {
                  e.stopPropagation();
                  onInteractSound();
                  setCrtChannel((prev) =>
                    prev === 'standby'
                      ? 'dev'
                      : prev === 'dev'
                        ? 'bars'
                        : 'standby'
                  );
                }}
                onPointerOver={() => setPointerCursor(true)}
                onPointerOut={() => setPointerCursor(false)}
              >
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.86, 0.74, 0.7]} />
                  <meshStandardMaterial color="#2a1c12" roughness={0.62} />
                </mesh>
                <mesh position={[0, 0.02, 0.345]}>
                  <boxGeometry args={[0.76, 0.62, 0.03]} />
                  <meshStandardMaterial color="#181412" roughness={0.5} />
                </mesh>
                <mesh position={[0, 0.02, 0.365]}>
                  <planeGeometry args={[0.68, 0.54]} />
                  <meshStandardMaterial
                    ref={crtTvScreenMatRef}
                    map={crtTvTex}
                    emissive="#1a3d5c"
                    emissiveIntensity={0.45}
                    roughness={0.22}
                  />
                </mesh>
              </group>
            </group>

            {/* Right Open Shelf Unit with Side Uprights, Books, and Grounded Robot */}
            <group position={[2.68, 0.96, -0.68]} rotation={[0, -0.42, 0]}>
              {/* Side uprights & rear rail so shelves never float */}
              <mesh
                position={[-0.45, -0.05, 0]}
                material={shared.woodShelfMat}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[0.06, 0.88, 0.68]} />
              </mesh>
              <mesh
                position={[0.45, -0.05, 0]}
                material={shared.woodShelfMat}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[0.06, 0.88, 0.68]} />
              </mesh>

              {/* Lower shelf top is y = -0.415 */}
              <mesh
                position={[0, -0.45, 0]}
                geometry={shared.shelfPlankGeo}
                material={shared.woodShelfMat}
                castShadow
                receiveShadow
              />
              {/* Upper shelf */}
              <mesh
                position={[0, 0.35, 0]}
                geometry={shared.shelfPlankGeo}
                material={shared.woodShelfMat}
                castShadow
                receiveShadow
              />

              {/* Books resting cleanly at y = -0.415 */}
              <mesh position={[0.2, -0.175, -0.02]} castShadow>
                <boxGeometry args={[0.12, 0.48, 0.36]} />
                <meshStandardMaterial color="#3c2b21" roughness={0.75} />
              </mesh>
              <mesh position={[0.33, -0.205, -0.02]} castShadow>
                <boxGeometry args={[0.09, 0.42, 0.34]} />
                <meshStandardMaterial color="#1f4d4d" roughness={0.75} />
              </mesh>

              {/* Grounded Orange Workshop Robot (feet planted on lower shelf at y = -0.415!) */}
              <group
                position={[-0.14, -0.415, 0.06]}
                onClick={(e) => {
                  e.stopPropagation();
                  onInteractSound();
                  setBotNod((prev) => (prev === 0 ? 0.14 : 0));
                }}
                onPointerOver={() => setPointerCursor(true)}
                onPointerOut={() => setPointerCursor(false)}
              >
                {/* Left & Right feet/legs */}
                <mesh position={[-0.06, 0.04, 0.02]} castShadow>
                  <boxGeometry args={[0.06, 0.08, 0.11]} />
                  <meshStandardMaterial color="#d46a28" roughness={0.45} />
                </mesh>
                <mesh position={[0.06, 0.04, 0.02]} castShadow>
                  <boxGeometry args={[0.06, 0.08, 0.11]} />
                  <meshStandardMaterial color="#d46a28" roughness={0.45} />
                </mesh>
                {/* Torso resting on legs */}
                <mesh position={[0, 0.18, 0]} castShadow>
                  <boxGeometry args={[0.22, 0.2, 0.18]} />
                  <meshStandardMaterial color="#d46a28" roughness={0.45} />
                </mesh>
                {/* Side arms */}
                <mesh position={[-0.14, 0.17, 0.02]} castShadow>
                  <boxGeometry args={[0.05, 0.15, 0.06]} />
                  <meshStandardMaterial color="#b5551a" roughness={0.5} />
                </mesh>
                <mesh position={[0.14, 0.17, 0.02]} castShadow>
                  <boxGeometry args={[0.05, 0.15, 0.06]} />
                  <meshStandardMaterial color="#b5551a" roughness={0.5} />
                </mesh>
                {/* Chest gauge panel */}
                <mesh position={[0, 0.18, 0.094]}>
                  <planeGeometry args={[0.12, 0.09]} />
                  <meshStandardMaterial color="#f7f4ea" roughness={0.7} />
                </mesh>
                {/* Head (interactive nod) */}
                <group ref={botHeadRef} position={[0, 0.37, 0]}>
                  <mesh castShadow>
                    <boxGeometry args={[0.28, 0.19, 0.2]} />
                    <meshStandardMaterial color="#d46a28" roughness={0.45} />
                  </mesh>
                  <mesh position={[0, 0.0, 0.103]}>
                    <planeGeometry args={[0.2, 0.115]} />
                    <meshStandardMaterial color="#15241e" />
                  </mesh>
                  <mesh position={[-0.05, 0.01, 0.107]}>
                    <boxGeometry args={[0.03, 0.04, 0.01]} />
                    <meshStandardMaterial color="#5fb8b8" emissive="#5fb8b8" />
                  </mesh>
                  <mesh position={[0.05, 0.01, 0.107]}>
                    <boxGeometry args={[0.03, 0.04, 0.01]} />
                    <meshStandardMaterial color="#5fb8b8" emissive="#5fb8b8" />
                  </mesh>
                </group>
              </group>
            </group>
          </group>
        }
      />
    </group>
  );
};

export const WorkshopDeskScene: React.FC<WorkshopDeskProps> = ({
  activeSection,
  scrollStateRef,
  activeProjectId,
  activeSkill,
  activeContactTab,
  exploreMode,
  simplified = false,
  onSelectProject,
  onHoverProject,
  onSelectContactTab,
  onToggleExploreMode,
  onExitExplore,
  onInteractSound,
}) => {
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const [presetOverride, setPresetOverride] = useState<CameraPreset | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setPresetOverride(exploreMode ? DEFAULT_CAMERA_PRESET : null);
  }, [exploreMode]);

  useEffect(() => {
    return () => {
      document.body.classList.remove('mac-hover-interactive');
    };
  }, []);

  const fallback = (
    <DeskFallback
      activeSection={activeSection}
      activeProjectId={activeProjectId}
      reason="no-webgl"
    />
  );

  if (!webglSupported || contextLost) {
    return fallback;
  }

  return (
    <div className="relative size-full bg-[#19130f]">
      <div
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
          canvasReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <DeskLoader label="Mounting CRT & 3D hardware..." />
      </div>
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={<DeskLoader label="Loading 3D scene..." />}>
          <Canvas
            shadows={!simplified}
            dpr={simplified ? [1, 1.15] : [1, 1.5]}
            camera={{
              position: DEFAULT_CAMERA_PRESET.position,
              fov: 38,
              near: 0.1,
              far: 40,
            }}
            gl={{
              antialias: !simplified,
              powerPreference: simplified ? 'low-power' : 'high-performance',
            }}
            onCreated={({ gl }) => {
              setCanvasReady(true);
              gl.domElement.addEventListener(
                'webglcontextlost',
                (event) => {
                  event.preventDefault();
                  setContextLost(true);
                },
                false
              );
              gl.domElement.addEventListener(
                'webglcontextrestored',
                () => setContextLost(false),
                false
              );
            }}
          >
            <color attach="background" args={['#140f0c']} />
            <fog attach="fog" args={['#140f0c', 9.5, 19]} />

            {/* Warm incandescent late-90s desk lamp lighting */}
            <ambientLight intensity={simplified ? 0.85 : 0.52} color="#ffe0ba" />
            <hemisphereLight
              args={['#ffe7c4', '#261a12', simplified ? 0.45 : 0.6]}
            />
            <directionalLight
              castShadow={!simplified}
              position={[-3.4, 5.1, 3.6]}
              intensity={simplified ? 1.5 : 2.1}
              color="#ffd294"
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
              shadow-bias={-0.0005}
            />
            {!simplified && (
              <>
                <pointLight
                  position={[-1.4, 2.9, 1.6]}
                  intensity={5.8}
                  distance={9}
                  color="#f3c77a"
                />
                <pointLight
                  position={[2.0, 1.9, 2.2]}
                  intensity={1.6}
                  distance={7.5}
                  color="#8ed6d6"
                />
              </>
            )}

            <CameraRig
              scrollStateRef={scrollStateRef}
              exploreMode={exploreMode}
              cameraPresetOverride={presetOverride}
              reducedMotion={reducedMotion}
            />

            <WorkshopHardware
              activeSection={activeSection}
              scrollStateRef={scrollStateRef}
              activeProjectId={activeProjectId}
              activeSkill={activeSkill}
              activeContactTab={activeContactTab}
              reducedMotion={reducedMotion}
              onSelectProject={onSelectProject}
              onHoverProject={onHoverProject}
              onSelectContactTab={onSelectContactTab}
              onExitExplore={onExitExplore}
              onInteractSound={onInteractSound}
            />

            {exploreMode && (
              <OrbitControls
                enableDamping
                dampingFactor={0.08}
                minDistance={2.2}
                maxDistance={7.6}
                minPolarAngle={0.35}
                maxPolarAngle={Math.PI / 2 - 0.08}
                onStart={() => setPresetOverride(null)}
              />
            )}
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>

      {/* Interactive Explore HUD bar — shown only in Explore mode to keep normal viewport faithful & uncluttered */}
      {exploreMode && (
        <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2">
          <div className="pointer-events-auto border border-black bg-room/90 px-2.5 py-1 font-body text-[11px] text-on-room-2 shadow-[2px_2px_0_#000]">
            Drag to orbit · Scroll to zoom · Click Mac, floppies, cards, CRT, or consoles
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
            {(
              [
                ['Overview', STAGE_KEYFRAMES[0] ?? DEFAULT_CAMERA_PRESET],
                ['Floppies', STAGE_KEYFRAMES[1] ?? DEFAULT_CAMERA_PRESET],
                ['Keyboard', STAGE_KEYFRAMES[2] ?? DEFAULT_CAMERA_PRESET],
                ['Console', STAGE_KEYFRAMES[3] ?? DEFAULT_CAMERA_PRESET],
                ['Contact', STAGE_KEYFRAMES[4] ?? DEFAULT_CAMERA_PRESET],
              ] as const
            ).map(([label, preset]) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  onInteractSound();
                  setPresetOverride(preset);
                }}
                className="cursor-pointer border border-black bg-platinum px-2 py-1 font-body text-[11px] font-semibold text-ink hover:bg-ink hover:text-paper"
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setPresetOverride(null);
                onToggleExploreMode();
              }}
              className="cursor-pointer border border-black bg-accent-ink px-2.5 py-1 font-body text-[11px] font-semibold text-paper hover:bg-accent"
            >
              Exit desk
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
