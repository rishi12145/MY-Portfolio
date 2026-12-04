"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COSMIC_THEMES } from "./ThemeManager";
import type { SkyMode } from "@/providers/ThemeProvider";

export function Comets({
  skyMode,
  reducedMotion,
}: {
  skyMode: SkyMode;
  reducedMotion: boolean;
}) {
  const cometRef = useRef<THREE.Group>(null);
  const tailMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const comaMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const stateRef = useRef({
    active: false,
    cooldown: 3.5,
    timer: 0,
    duration: 3.6,
    start: new THREE.Vector3(12, 6, -15),
    dir: new THREE.Vector3(-0.92, -0.39, 0).normalize(),
    speed: 7.4,
  });

  const haloGeo = useMemo(() => new THREE.SphereGeometry(0.16, 16, 16), []);

  useFrame((_, delta) => {
    if (reducedMotion || !cometRef.current || !tailMatRef.current || !comaMatRef.current) return;
    const dt = Math.min(delta, 0.05);
    const s = stateRef.current;
    const palette = COSMIC_THEMES[skyMode];

    tailMatRef.current.color.lerp(palette.cometColor, dt * 2.5);
    comaMatRef.current.color.lerp(palette.starTintA, dt * 2.5);

    if (!s.active) {
      s.cooldown -= dt;
      cometRef.current.visible = false;
      if (s.cooldown <= 0) {
        s.active = true;
        s.timer = 0;
        const fromLeft = Math.random() > 0.55;
        s.start.set(
          fromLeft ? -13 : 13,
          3.5 + Math.random() * 4.5,
          -14 - Math.random() * 6
        );
        s.dir
          .set(fromLeft ? 0.9 : -0.9, -0.32 - Math.random() * 0.22, 0)
          .normalize();
      }
      return;
    }

    s.timer += dt;
    const t = s.timer / s.duration;
    if (t >= 1) {
      s.active = false;
      s.cooldown = 7.5 + Math.random() * 6.5;
      cometRef.current.visible = false;
      return;
    }

    cometRef.current.visible = true;
    cometRef.current.position.copy(s.start).addScaledVector(s.dir, s.timer * s.speed);
    cometRef.current.rotation.z = Math.atan2(s.dir.y, s.dir.x);

    const fade = t < 0.15 ? t / 0.15 : Math.max(0, 1 - (t - 0.15) / 0.85);
    tailMatRef.current.opacity = fade * 0.55;
    comaMatRef.current.opacity = fade * 0.9;
  });

  return (
    <group ref={cometRef} visible={false}>
      {/* Central luminous comet nucleus */}
      <mesh>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {/* Coma glow */}
      <mesh geometry={haloGeo}>
        <meshBasicMaterial
          ref={comaMatRef}
          color="#e2e8f0"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Long tapered fading tail */}
      <mesh position={[-3.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.004, 0.13, 6.2, 12, 1, true]} />
        <meshBasicMaterial
          ref={tailMatRef}
          color="#93c5fd"
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
