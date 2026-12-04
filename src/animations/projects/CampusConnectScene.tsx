"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [3.6, 3.2, 4.8], target: [0, 0.2, 0] },      // 0: Isometric 3D University Campus
  { position: [-2.4, 2.2, 5.0], target: [-0.8, 0.3, 0] },  // 1: Student (9) & Admin (12) Portals
  { position: [2.2, 2.1, 4.8], target: [1.4, -0.3, 0] },   // 2: 12-Table PostgreSQL Schema
  { position: [1.6, 1.9, 4.4], target: [1.1, 0.1, 0] },    // 3: JWT RBAC & Row Level Security
  { position: [-0.4, 2.8, 5.4], target: [0, 0.3, 0] },     // 4: Realtime WebSocket Sync
  { position: [0.6, 3.0, 6.4], target: [0.2, 0.2, 0] },     // 5: Complete Digital Campus Ecosystem
];

export function CampusConnectScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const shieldRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!playing || !shieldRef.current) return;
    shieldRef.current.rotation.y += Math.min(delta, 0.05) * 0.8;
  });

  const buildings: { pos: [number, number, number]; size: [number, number, number]; color: string }[] = [
    { pos: [-1.45, 0.35, -0.75], size: [0.85, 0.7, 0.65], color: "#1e3a8a" },
    { pos: [-0.25, 0.52, -0.95], size: [1.05, 1.04, 0.75], color: "#312e81" },
    { pos: [-1.55, 0.28, 0.65], size: [0.75, 0.56, 0.72], color: "#0f766e" },
    { pos: [-0.35, 0.24, 0.75], size: [0.95, 0.48, 0.58], color: "#1d4ed8" },
  ];

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 1: Isometric 3D University Campus Base & Buildings */}
      <group position={[-0.75, -0.45, 0]}>
        <mesh receiveShadow>
          <boxGeometry args={[3.4, 0.16, 2.8]} />
          <meshStandardMaterial color="#091526" roughness={0.8} metalness={0.2} />
        </mesh>

        {/* Central Academic Quad */}
        <mesh position={[-0.85, 0.09, 0]}>
          <boxGeometry args={[1.6, 0.02, 1.1]} />
          <meshStandardMaterial color="#064e3b" roughness={0.9} />
        </mesh>

        {buildings.map((b, idx) => (
          <mesh key={idx} position={b.pos} castShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={0.25} roughness={0.35} />
          </mesh>
        ))}

        {showLabels && (
          <Html position={[-0.9, 1.35, -0.6]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
            <div className="rounded bg-black/80 border border-blue-400/40 px-2 py-0.5 text-[9px] font-mono text-blue-200 whitespace-nowrap">
              Isometric Campus • 9 Student + 12 Admin Modules
            </div>
          </Html>
        )}
      </group>

      {/* Stage 2: Floating Student & Admin Portal Interfaces */}
      {activeStage >= 1 && (
        <group position={[-1.4, 1.05, 0.8]}>
          <mesh position={[-0.7, 0, 0]}>
            <boxGeometry args={[0.95, 0.65, 0.06]} />
            <meshStandardMaterial color="#0b1326" emissive="#38bdf8" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0.55, 0, 0]}>
            <boxGeometry args={[0.95, 0.65, 0.06]} />
            <meshStandardMaterial color="#0b1326" emissive="#a855f7" emissiveIntensity={0.45} />
          </mesh>
        </group>
      )}

      {/* Stage 3: 12-Table PostgreSQL Schema Grid */}
      {activeStage >= 2 && (
        <group position={[2.0, -0.35, 0]}>
          {Array.from({ length: 12 }, (_, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            return (
              <mesh key={idx} position={[(col - 1.5) * 0.42, (1 - row) * 0.36, 0]}>
                <boxGeometry args={[0.32, 0.24, 0.24]} />
                <meshStandardMaterial color="#1d4ed8" emissive="#3b82f6" emissiveIntensity={0.55} />
              </mesh>
            );
          })}
          {showLabels && (
            <Html position={[0, -0.85, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-sky-400/40 px-2 py-0.5 text-[9px] font-mono text-sky-200 whitespace-nowrap">
                12-Table PostgreSQL + RLS
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 4: JWT RBAC & Row Level Security Gate */}
      {activeStage >= 3 && (
        <mesh ref={shieldRef} position={[0.85, 0.1, 0.25]}>
          <octahedronGeometry args={[0.36, 0]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.95} wireframe />
        </mesh>
      )}

      {/* Stage 5 & 6: Realtime WebSocket Sync Across Devices */}
      {activeStage >= 4 && (
        <>
          <DataParticles
            points={[
              [-1.6, 0.85, 0.6],
              [0.85, 0.1, 0.25],
              [2.0, -0.2, 0],
            ]}
            color="#22d3ee"
            count={14}
            playing={playing}
          />
          <DataParticles
            points={[
              [2.0, -0.2, 0],
              [0.5, 0.8, -0.4],
              [-1.8, 0.2, -0.6],
            ]}
            color="#a855f7"
            count={12}
            playing={playing}
          />
        </>
      )}
    </group>
  );
}
