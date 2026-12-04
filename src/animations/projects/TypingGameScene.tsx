"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [0, 2.5, 4.6], target: [0, 0.1, 0] },     // 0: Mechanical Keyboard Intro
  { position: [-0.8, 2.1, 3.8], target: [0, -0.2, 0.4] }, // 1: Active Keycap Presses
  { position: [0, 1.5, 4.2], target: [0, 0.7, -0.7] },  // 2: Real-Time WPM Display
  { position: [0.8, 1.7, 4.8], target: [0, 0.6, -0.7] }, // 3: Two Game Modes
  { position: [1.8, 1.8, 5.2], target: [1.5, 0.4, 0] }, // 4: Abstract Game OOP Hierarchy
  { position: [0.2, 2.2, 5.8], target: [0.2, 0.2, 0] }, // 5: Completed Typing Score
];

export function TypingGameScene({ progress, activeStage, playing, showLabels }: SceneRuntimeProps) {
  const keyRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (!playing) return;
    const activeKey = Math.floor(state.clock.elapsedTime * 7) % 18;
    keyRefs.current.forEach((k, i) => {
      if (!k) return;
      const pressed = activeStage >= 1 && i === activeKey;
      k.position.y = pressed ? -0.24 : -0.18;
      (k.material as THREE.MeshStandardMaterial).emissiveIntensity = pressed ? 1.2 : 0.2;
    });
  });

  const sampleText = "class Game { virtual void start() = 0; };";
  const typedLen = Math.min(sampleText.length, Math.floor(progress * sampleText.length * 1.3));
  const wpm = Math.min(92, Math.round(38 + progress * 54));

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 1 & 2: 3D Mechanical Keyboard Base + Animated Keycaps */}
      <group position={[-0.35, -0.3, 0.55]} rotation={[0.2, 0, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <boxGeometry args={[3.4, 0.16, 1.3]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
        </mesh>
        {Array.from({ length: 18 }, (_, i) => {
          const col = i % 6;
          const row = Math.floor(i / 6);
          return (
            <mesh
              key={i}
              ref={(el) => {
                keyRefs.current[i] = el;
              }}
              position={[(col - 2.5) * 0.48, -0.18, (row - 1) * 0.36]}
            >
              <boxGeometry args={[0.38, 0.12, 0.28]} />
              <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={0.2} />
            </mesh>
          );
        })}
      </group>

      {/* Monitor Displaying Live Typed Code, Mode & WPM */}
      <group position={[-0.35, 0.78, -0.72]}>
        <mesh>
          <boxGeometry args={[3.2, 1.55, 0.1]} />
          <meshStandardMaterial color="#090d1a" emissive="#1d4ed8" emissiveIntensity={0.25} />
        </mesh>
        {showLabels && (
          <Html position={[0, 0, 0.08]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
            <div className="w-64 rounded-xl bg-black/90 border border-sky-400/40 p-3 font-mono text-[10px] text-slate-200">
              <div className="flex justify-between text-cyan-300 mb-1.5">
                <span>{activeStage === 3 ? "Mode 2: Arcade" : "Mode 1: Speed Test"}</span>
                <span>{wpm} WPM</span>
              </div>
              <div className="text-emerald-300 break-all">
                {sampleText.slice(0, typedLen)}
                <span className="animate-pulse">_</span>
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* Stage 5: Abstract Game Class + 3 Virtual Subclasses */}
      {activeStage >= 4 && (
        <group position={[2.25, 0.35, 0]}>
          <mesh position={[0, 0.75, 0]}>
            <boxGeometry args={[1.15, 0.42, 0.2]} />
            <meshStandardMaterial color="#7c3aed" emissive="#8b5cf6" emissiveIntensity={0.6} />
          </mesh>
          {[-0.45, 0, 0.45].map((x, idx) => (
            <mesh key={idx} position={[x, -0.1, 0]}>
              <boxGeometry args={[0.35, 0.35, 0.2]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.55} />
            </mesh>
          ))}
          {showLabels && (
            <Html position={[0, -0.6, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-violet-400/40 px-2 py-0.5 text-[9px] font-mono text-violet-200 whitespace-nowrap">
                Abstract Game • 3 Subclasses • 3 Virtual Methods
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
