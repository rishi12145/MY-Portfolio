"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COSMIC_THEMES } from "./ThemeManager";
import type { SkyMode } from "@/providers/ThemeProvider";

interface FallingDrop {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
}

export function FallingStars({
  count,
  skyMode,
  reducedMotion,
}: {
  count: number;
  skyMode: SkyMode;
  reducedMotion: boolean;
}) {
  const lineRef = useRef<THREE.LineSegments>(null);
  const matRef = useRef<THREE.LineBasicMaterial>(null);

  const drops = useMemo<FallingDrop[]>(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 32,
      y: (Math.random() - 0.5) * 24,
      z: -8 - Math.random() * 20,
      vx: -0.45 - Math.random() * 0.65,
      vy: -1.6 - Math.random() * 2.2,
      len: 0.24 + Math.random() * 0.35,
      alpha: 0.3 + Math.random() * 0.5,
    }));
  }, [count]);

  const positions = useMemo(() => new Float32Array(count * 6), [count]);

  useFrame((_, delta) => {
    if (!lineRef.current || !matRef.current) return;
    const dt = Math.min(delta, 0.05);
    matRef.current.color.lerp(COSMIC_THEMES[skyMode].starTintB, dt * 2.5);

    const attr = lineRef.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      if (!d) continue;
      if (!reducedMotion) {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.y < -13 || d.x < -18) {
          d.x = (Math.random() - 0.35) * 32;
          d.y = 13 + Math.random() * 4;
        }
      }

      const idx = i * 6;
      positions[idx] = d.x;
      positions[idx + 1] = d.y;
      positions[idx + 2] = d.z;
      positions[idx + 3] = d.x - d.vx * d.len * 0.28;
      positions[idx + 4] = d.y - d.vy * d.len * 0.28;
      positions[idx + 5] = d.z;
    }
    attr.needsUpdate = true;
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial
        ref={matRef}
        color="#cbd5e1"
        transparent
        opacity={0.34}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}
