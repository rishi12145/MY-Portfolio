"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COSMIC_THEMES } from "./ThemeManager";
import type { SkyMode } from "@/providers/ThemeProvider";

export function CosmicParticles({
  count,
  skyMode,
  reducedMotion,
}: {
  count: number;
  skyMode: SkyMode;
  reducedMotion: boolean;
}) {
  const clusterRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.PointsMaterial>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      const phi = Math.acos(1 - 2 * u);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 4.6 + ((i * 17) % 10) * 0.45;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 8;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = COSMIC_THEMES[skyMode];

    if (matRef.current) {
      matRef.current.color.lerp(target.nebulaC, dt * 2.2);
    }

    const scrollRatio =
      typeof window !== "undefined"
        ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 6)
        : 0;

    if (clusterRef.current) {
      clusterRef.current.position.x = THREE.MathUtils.lerp(
        clusterRef.current.position.x,
        state.pointer.x * 0.65,
        dt * 2
      );
      clusterRef.current.position.y = THREE.MathUtils.lerp(
        clusterRef.current.position.y,
        state.pointer.y * 0.4 - scrollRatio * 0.25,
        dt * 2
      );
      if (!reducedMotion) {
        clusterRef.current.rotation.y += dt * 0.032;
        clusterRef.current.rotation.x += dt * 0.008;
      }
    }
  });

  return (
    <group>
      <points ref={clusterRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={matRef}
          size={0.05}
          color="#60a5fa"
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
