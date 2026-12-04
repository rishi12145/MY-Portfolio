"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COSMIC_THEMES } from "./ThemeManager";
import type { SkyMode } from "@/providers/ThemeProvider";

export function StarField({
  count,
  skyMode,
  reducedMotion,
}: {
  count: number;
  skyMode: SkyMode;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, sizes, phases, weights } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const ph = new Float32Array(count);
    const wt = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Distribute across an ultrawide 3D cosmic volume reaching all 4 corners
      const isCluster = i % 5 === 0;
      const spreadX = isCluster ? 44 : 92;
      const spreadY = isCluster ? 34 : 66;
      const clusterOffsetX = isCluster ? Math.sin(i * 0.13) * 14 : 0;
      const clusterOffsetY = isCluster ? Math.cos(i * 0.17) * 9 : 0;

      pos[i * 3] = (Math.random() - 0.5) * spreadX + clusterOffsetX;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY + clusterOffsetY;
      pos[i * 3 + 2] = -4 - Math.random() * 44;

      // Tiny distant, medium glowing, and bright hero stars
      const tier = Math.random();
      sz[i] = tier > 0.96 ? 3.8 : tier > 0.78 ? 2.1 : 0.9 + Math.random() * 0.7;
      ph[i] = Math.random() * Math.PI * 2;
      wt[i] = Math.random();
    }

    return { positions: pos, sizes: sz, phases: ph, weights: wt };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uTintA: { value: COSMIC_THEMES.night.starTintA.clone() },
      uTintB: { value: COSMIC_THEMES.night.starTintB.clone() },
      uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = COSMIC_THEMES[skyMode];

    uniforms.uTintA.value.lerp(target.starTintA, dt * 2.5);
    uniforms.uTintB.value.lerp(target.starTintB, dt * 2.5);

    if (!reducedMotion) {
      uniforms.uTime.value += dt;
    }

    if (pointsRef.current) {
      const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
      const targetX = -state.pointer.x * 0.55;
      const targetY = -state.pointer.y * 0.35 + scrollY * 0.0018;
      pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, targetX, dt * 2.2);
      pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, targetY, dt * 2.2);

      if (!reducedMotion) {
        pointsRef.current.rotation.z += dt * 0.006;
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aWeight" args={[weights, 1]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          attribute float aSize;
          attribute float aPhase;
          attribute float aWeight;
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vAlpha;
          varying float vWeight;

          void main() {
            vWeight = aWeight;
            float twinkle = 0.52 + 0.48 * sin(uTime * (0.9 + aWeight * 1.8) + aPhase);
            vAlpha = twinkle;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 2.0));
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          uniform vec3 uTintA;
          uniform vec3 uTintB;
          varying float vAlpha;
          varying float vWeight;

          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float glow = pow(1.0 - d * 2.0, 2.2);
            vec3 col = mix(uTintA, uTintB, vWeight);
            gl_FragColor = vec4(col, glow * vAlpha);
          }
        `}
      />
    </points>
  );
}
