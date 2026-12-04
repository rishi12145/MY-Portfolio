"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COSMIC_THEMES } from "./ThemeManager";
import type { SkyMode } from "@/providers/ThemeProvider";

interface StreakState {
  active: boolean;
  timer: number;
  cooldown: number;
  duration: number;
  start: THREE.Vector3;
  dir: THREE.Vector3;
  speed: number;
  length: number;
}

export function ShootingStars({
  skyMode,
  reducedMotion,
}: {
  skyMode: SkyMode;
  reducedMotion: boolean;
}) {
  const poolSize = 4;
  const groupRefs = useRef<(THREE.Group | null)[]>([]);
  const matRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);

  const streaks = useMemo<StreakState[]>(() => {
    return Array.from({ length: poolSize }, (_, idx) => ({
      active: idx === 0,
      timer: 0,
      cooldown: 1.5 + idx * 2.4,
      duration: 1.05 + (idx % 2) * 0.35,
      start: new THREE.Vector3(6 + idx * 2, 5 + idx, -14 - idx * 3),
      dir: new THREE.Vector3(-0.88, -0.47, 0).normalize(),
      speed: 14 + idx * 2.5,
      length: 3.4 + (idx % 3) * 0.9,
    }));
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const targetCol = COSMIC_THEMES[skyMode].cometColor;

    streaks.forEach((s, i) => {
      const grp = groupRefs.current[i];
      const mat = matRefs.current[i];
      if (!grp || !mat) return;

      mat.color.lerp(targetCol, dt * 3);

      if (!s.active) {
        s.cooldown -= dt;
        grp.visible = false;
        if (s.cooldown <= 0) {
          s.active = true;
          s.timer = 0;
          s.start.set(
            (Math.random() - 0.1) * 16,
            3.5 + Math.random() * 5.5,
            -10 - Math.random() * 14
          );
          const angle = Math.PI * (0.68 + Math.random() * 0.16);
          s.dir.set(Math.cos(angle), -Math.abs(Math.sin(angle)) * 0.65, 0).normalize();
          s.speed = 13 + Math.random() * 7;
        }
        return;
      }

      s.timer += dt;
      const t = s.timer / s.duration;
      if (t >= 1) {
        s.active = false;
        s.cooldown = 2.6 + Math.random() * 4.5;
        grp.visible = false;
        return;
      }

      grp.visible = true;
      const dist = s.timer * s.speed;
      grp.position.copy(s.start).addScaledVector(s.dir, dist);
      grp.rotation.z = Math.atan2(s.dir.y, s.dir.x);

      const fade = t < 0.2 ? t / 0.2 : Math.max(0, 1 - (t - 0.2) / 0.8);
      mat.opacity = fade * 0.92;
    });
  });

  return (
    <group>
      {streaks.map((s, i) => (
        <group
          key={i}
          ref={(el) => {
            groupRefs.current[i] = el;
          }}
          visible={false}
        >
          {/* Glowing head */}
          <mesh>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
          </mesh>
          {/* Tapered tail */}
          <mesh position={[-s.length * 0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.002, 0.032, s.length, 6]} />
            <meshBasicMaterial
              ref={(el) => {
                matRefs.current[i] = el;
              }}
              color="#e2e8f0"
              transparent
              opacity={0.85}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
