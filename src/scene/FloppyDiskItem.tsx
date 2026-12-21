import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { ProjectRecord } from '../config/portfolio';
import { createFloppyLabelTexture } from './deskTextures';

interface FloppyDiskItemProps {
  project: ProjectRecord;
  slotIndex: number;
  isActive: boolean;
  reducedMotion: boolean;
  bodyGeo: THREE.BufferGeometry;
  shutterGeo: THREE.BoxGeometry;
  shutterCutoutGeo: THREE.BoxGeometry;
  labelGeo: THREE.PlaneGeometry;
  bodyMat: THREE.MeshStandardMaterial;
  shutterMat: THREE.MeshStandardMaterial;
  shutterCutoutMat: THREE.MeshStandardMaterial;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
}

export const FloppyDiskItem: React.FC<FloppyDiskItemProps> = ({
  project,
  slotIndex,
  isActive,
  reducedMotion,
  bodyGeo,
  shutterGeo,
  shutterCutoutGeo,
  labelGeo,
  bodyMat,
  shutterMat,
  shutterCutoutMat,
  onSelect,
  onHover,
}) => {
  const groupRef = useRef<THREE.Group | null>(null);
  const labelTex = useMemo(
    () =>
      createFloppyLabelTexture(
        project.floppyLabel,
        project.floppyColor,
        project.index
      ),
    [project.floppyLabel, project.floppyColor, project.index]
  );

  useEffect(() => () => labelTex.dispose(), [labelTex]);

  // Slot 01 (EstateX) sits cleanly at the front of the caddy (+Z), stacking backward
  const baseZ = 0.35 - slotIndex * 0.115;

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const safeDelta = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime + slotIndex * 0.7;
    const floatBob =
      isActive && !reducedMotion ? Math.sin(t * 2.2) * 0.018 : 0;
    const floatSway =
      isActive && !reducedMotion ? Math.cos(t * 1.6) * 0.024 : 0;

    const targetY = isActive ? 0.98 + floatBob : 0.34;
    const targetZ = isActive ? baseZ + 0.075 : baseZ;
    const targetRotX = isActive ? -0.14 : 0;
    const targetRotY = isActive ? 0.25 : 0;
    const targetRotZ = isActive ? -0.04 + floatSway : 0;
    const targetScale = isActive ? 1.07 : 1;

    const damp = reducedMotion ? 1 : 1 - Math.exp(-10 * safeDelta);

    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, damp);
    group.position.z = THREE.MathUtils.lerp(group.position.z, targetZ, damp);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, damp);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, damp);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetRotZ, damp);
    const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, damp);
    group.scale.setScalar(nextScale);
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0.34, baseZ]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.classList.add('mac-hover-interactive');
        onHover(true);
      }}
      onPointerOut={() => {
        document.body.classList.remove('mac-hover-interactive');
        onHover(false);
      }}
    >
      {/* Chamfered 3.5" shell centered along Z (front face at z = +0.018) */}
      <mesh geometry={bodyGeo} material={bodyMat} castShadow receiveShadow />

      {/* Sliding metallic shutter + dark rectangular cutout */}
      <mesh
        position={[0.04, 0.185, 0]}
        geometry={shutterGeo}
        material={shutterMat}
        castShadow
      />
      <mesh
        position={[0.095, 0.185, 0]}
        geometry={shutterCutoutGeo}
        material={shutterCutoutMat}
      />

      {/* Printed adhesive paper label offset cleanly at z = +0.023 to avoid z-fighting */}
      <mesh position={[0, -0.075, 0.023]} geometry={labelGeo}>
        <meshStandardMaterial map={labelTex} roughness={0.72} />
      </mesh>

      {isActive && (
        <Html
          position={[0, 0.42, 0]}
          center
          distanceFactor={5}
          style={{ pointerEvents: 'none' }}
        >
          <div className="relative flex flex-col items-center">
            <div className="border-2 border-black bg-paper px-3 py-1 font-display text-sm font-bold whitespace-nowrap text-ink shadow-[3px_3px_0_#000]">
              {project.title}
            </div>
            <div className="-mt-px h-0 w-0 border-x-[6px] border-t-[7px] border-x-transparent border-t-black" />
          </div>
        </Html>
      )}
    </group>
  );
};
