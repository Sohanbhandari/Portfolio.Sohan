import React, { Component, Suspense, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { ASSET_SLOTS, type AssetSlotId } from './assetSlots';

class SlotErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

const GlbModelInstance: React.FC<{ url: string; scale?: number }> = ({
  url,
  scale = 1,
}) => {
  const gltf = useGLTF(url);
  // Clone so reusable asset slots (e.g. shelves, cartridges, floppies) can share one loaded GLB cleanly.
  const cloned = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  return <primitive object={cloned} scale={scale} />;
};

interface AssetSlotProps {
  slotId: AssetSlotId;
  fallback: React.ReactNode;
}

export const AssetSlot: React.FC<AssetSlotProps> = ({ slotId, fallback }) => {
  const config = ASSET_SLOTS[slotId];

  if (config.source !== 'glb') {
    return <>{fallback}</>;
  }

  return (
    <SlotErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GlbModelInstance url={config.url} scale={config.scale} />
      </Suspense>
    </SlotErrorBoundary>
  );
};
