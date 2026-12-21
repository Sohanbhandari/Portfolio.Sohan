import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

interface KeySpec {
  x: number;
  z: number;
  w: number;
  isMod?: boolean;
}

/** Dual-tone instanced keycaps with dark skirts and sculpted light tops for authentic ADB keyboard depth. */
export const InstancedKeycaps: React.FC = () => {
  const baseMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const topMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const modMeshRef = useRef<THREE.InstancedMesh | null>(null);

  const { keys, regularCount, modCount } = useMemo(() => {
    const list: KeySpec[] = [];

    // Row 0: Function / number row
    for (let col = 0; col < 12; col += 1) {
      list.push({
        x: -0.825 + col * 0.149,
        z: -0.22,
        w: col === 11 ? 0.16 : 0.128,
        isMod: col === 11,
      });
    }

    // Row 1: QWERTY row
    list.push({ x: -0.805, z: -0.095, w: 0.175, isMod: true }); // Tab
    for (let col = 0; col < 11; col += 1) {
      list.push({
        x: -0.628 + col * 0.147,
        z: -0.095,
        w: 0.128,
      });
    }

    // Row 2: ASDF + Enter
    list.push({ x: -0.79, z: 0.03, w: 0.205, isMod: true }); // Caps
    for (let col = 0; col < 9; col += 1) {
      list.push({
        x: -0.595 + col * 0.146,
        z: 0.03,
        w: 0.128,
      });
    }
    list.push({ x: 0.775, z: 0.03, w: 0.225, isMod: true }); // Return

    // Row 3: Shift + Z.. / + Shift
    list.push({ x: -0.775, z: 0.155, w: 0.245, isMod: true });
    for (let col = 0; col < 8; col += 1) {
      list.push({
        x: -0.555 + col * 0.147,
        z: 0.155,
        w: 0.128,
      });
    }
    list.push({ x: 0.74, z: 0.155, w: 0.29, isMod: true });

    // Row 4: Bottom modifiers & wide Spacebar
    list.push({ x: -0.79, z: 0.275, w: 0.19, isMod: true });
    list.push({ x: -0.57, z: 0.275, w: 0.19, isMod: true });
    list.push({ x: -0.01, z: 0.275, w: 0.84 });
    list.push({ x: 0.54, z: 0.275, w: 0.19, isMod: true });
    list.push({ x: 0.77, z: 0.275, w: 0.21, isMod: true });

    const regs = list.filter((k) => !k.isMod);
    const mods = list.filter((k) => k.isMod);
    return {
      keys: [...regs, ...mods],
      regularCount: regs.length,
      modCount: mods.length,
    };
  }, []);

  useEffect(() => {
    const baseMesh = baseMeshRef.current;
    const topMesh = topMeshRef.current;
    const modMesh = modMeshRef.current;
    if (!baseMesh || !topMesh || !modMesh) return;

    const dummy = new THREE.Object3D();
    let rIdx = 0;
    let mIdx = 0;

    keys.forEach((k, idx) => {
      // Lower skirt shadow frame
      dummy.position.set(k.x, 0.044, k.z);
      dummy.scale.set(k.w, 0.032, 0.104);
      dummy.updateMatrix();
      baseMesh.setMatrixAt(idx, dummy.matrix);

      // Sculpted narrower keycap top
      dummy.position.set(k.x, 0.068, k.z);
      dummy.scale.set(k.w * 0.84, 0.022, 0.084);
      dummy.updateMatrix();
      if (k.isMod) {
        modMesh.setMatrixAt(mIdx, dummy.matrix);
        mIdx += 1;
      } else {
        topMesh.setMatrixAt(rIdx, dummy.matrix);
        rIdx += 1;
      }
    });

    baseMesh.instanceMatrix.needsUpdate = true;
    topMesh.instanceMatrix.needsUpdate = true;
    modMesh.instanceMatrix.needsUpdate = true;
  }, [keys]);

  return (
    <group>
      <instancedMesh
        ref={baseMeshRef}
        args={[undefined, undefined, keys.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#8c806c" roughness={0.62} />
      </instancedMesh>
      <instancedMesh
        ref={topMeshRef}
        args={[undefined, undefined, regularCount]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#dcd3be" roughness={0.5} />
      </instancedMesh>
      <instancedMesh
        ref={modMeshRef}
        args={[undefined, undefined, modCount]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#aba08b" roughness={0.55} />
      </instancedMesh>
    </group>
  );
};
