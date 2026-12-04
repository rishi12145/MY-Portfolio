"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { NeuralNetwork } from "../shared/NeuralNetwork";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [-2.4, 2.2, 5.4], target: [-1.4, 0.2, 0] },   // 0: 5G HetNet Towers & UEs
  { position: [0.1, 1.8, 5.2], target: [0.1, 0.1, 0] },     // 1: Value & Advantage Streams
  { position: [1.8, 2.1, 4.8], target: [1.8, 0.2, 0] },     // 2: Action Selection (Active/SM1 Sleep)
  { position: [0.2, 2.4, 6.6], target: [0.2, 0.2, 0] },     // 3: 25.05% Energy Reduction
];

export function DuelingDQNScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const towerRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.elapsedTime;
    towerRefs.current.forEach((m, idx) => {
      if (!m) return;
      const sleepMode = activeStage >= 2 && idx === 1;
      (m.material as THREE.MeshStandardMaterial).emissiveIntensity = sleepMode
        ? 0.12
        : 0.7 + Math.abs(Math.sin(t * 2.4 + idx)) * 0.5;
    });
  });

  const towers: [number, number, number][] = [
    [-2.4, 0, -0.5],
    [-1.7, 0, 0.7],
    [-1.0, 0, -0.4],
  ];

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* 5G HetNet Base Station Towers */}
      <group position={[0, -0.55, 0]}>
        <mesh position={[-1.7, -0.05, 0]}>
          <boxGeometry args={[2.3, 0.1, 2.1]} />
          <meshStandardMaterial color="#071122" roughness={0.85} />
        </mesh>
        {towers.map((pos, idx) => (
          <group key={idx} position={pos}>
            <mesh position={[0, 0.65, 0]}>
              <cylinderGeometry args={[0.06, 0.14, 1.3, 12]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh
              ref={(el) => {
                towerRefs.current[idx] = el;
              }}
              position={[0, 1.35, 0]}
            >
              <octahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.75} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Dueling DQN Value & Advantage Neural Streams */}
      {activeStage >= 1 && (
        <group position={[0.45, 0.15, 0]}>
          <NeuralNetwork layers={[4, 4, 2]} position={[0, 0.45, 0]} scale={0.55} colorA="#38bdf8" colorB="#10b981" playing={playing} />
          <NeuralNetwork layers={[4, 4, 2]} position={[0, -0.55, 0]} scale={0.55} colorA="#a855f7" colorB="#22d3ee" playing={playing} />
          <DataParticles
            points={[
              [-1.4, 0.4, 0],
              [-0.4, 0.2, 0],
              [0.45, 0.2, 0],
            ]}
            color="#38bdf8"
            count={10}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -1.25, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-cyan-400/40 px-2.5 py-0.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
                Value Stream V(s) + Advantage A(s,a)
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 3 & 4: Auto-SM1 Power Mode Selection & 25.05% Energy Savings */}
      {activeStage >= 2 && (
        <group position={[2.45, 0.15, 0]}>
          <mesh>
            <cylinderGeometry args={[0.52, 0.52, 1.25, 24]} />
            <meshStandardMaterial color="#052e22" emissive="#10b981" emissiveIntensity={0.65} />
          </mesh>
          <DataParticles
            points={[
              [1.2, 0.15, 0],
              [1.8, 0.15, 0],
              [2.45, 0.15, 0],
            ]}
            color="#10b981"
            count={10}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -1.05, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-emerald-400/55 bg-black/88 px-3 py-1.5 text-[10px] font-mono text-emerald-200 whitespace-nowrap">
                Auto-SM1: -25.05% Power • 0.00% Drop
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
