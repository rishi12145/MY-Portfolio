"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { SatelliteModel } from "../shared/SatelliteModel";
import { MountainTerrain } from "../shared/MountainTerrain";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [-2.6, 1.8, 4.8], target: [-1.8, 0.2, 0] },   // 0: Research Workstation
  { position: [-0.4, 2.2, 5.5], target: [0.1, 0.4, 0] },    // 1: Satellite & InSAR Data
  { position: [1.6, 1.8, 5.2], target: [1.6, 0.2, 0] },     // 2: 4-Model Benchmarking
  { position: [0.2, 2.0, 5.0], target: [0.1, 0.2, 0] },     // 3: SegFormer Fusion + Adaptive Training
  { position: [0.8, 2.0, 6.4], target: [0.4, 0.3, 0] },     // 4: Geological Reporting + Best Intern
];

export function ImpactLabScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!playing || !ringRef.current) return;
    ringRef.current.rotation.z += Math.min(delta, 0.05) * 0.6;
  });

  const benchmarkModels = [
    { x: 1.05, h: 0.75, color: "#64748b", label: "FCN-ResNet50" },
    { x: 1.55, h: 0.95, color: "#3b82f6", label: "ResUNet" },
    { x: 2.05, h: 1.15, color: "#818cf8", label: "MTF-ResUNet" },
    { x: 2.55, h: 1.55, color: "#22d3ee", label: "SegFormer-B2" },
  ];

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 1: Research Laboratory Workstation */}
      <group position={[-2.1, -0.4, 0]}>
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[1.65, 0.12, 1.0]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.48, -0.2]}>
          <boxGeometry args={[1.35, 0.82, 0.06]} />
          <meshStandardMaterial color="#0b1326" emissive="#2563eb" emissiveIntensity={0.35} />
        </mesh>
        {showLabels && (
          <Html position={[0, 1.08, -0.2]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
            <div className="rounded bg-black/80 border border-blue-400/40 px-2 py-0.5 text-[9px] font-mono text-blue-200 whitespace-nowrap">
              IMPACT Lab Workstation
            </div>
          </Html>
        )}
      </group>

      {/* Stage 2 & 4: Reusable Satellite + Mountain Terrain Asset */}
      {activeStage >= 1 && (
        <group position={[-0.1, -0.35, 0]}>
          <SatelliteModel
            position={[0, 2.05, 0]}
            scale={0.62}
            beamActive={activeStage === 1 || activeStage === 3}
            beamLength={1.85}
          />
          <MountainTerrain
            scale={0.52}
            displacement={activeStage >= 3 ? 0.8 : 0}
            showHeatmap={activeStage >= 3}
            showBoundary={activeStage >= 3}
          />
        </group>
      )}

      {/* Stage 3: 4-Model Benchmarking Pedestal */}
      {activeStage >= 2 && (
        <group position={[0, -0.65, 0]}>
          {benchmarkModels.map((m) => (
            <group key={m.label} position={[m.x, 0, 0]}>
              <mesh position={[0, m.h / 2, 0]}>
                <boxGeometry args={[0.32, m.h, 0.32]} />
                <meshStandardMaterial
                  color={m.color}
                  emissive={m.color}
                  emissiveIntensity={m.label === "SegFormer-B2" ? 0.7 : 0.25}
                />
              </mesh>
            </group>
          ))}
          {showLabels && (
            <Html position={[1.8, 1.85, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-cyan-400/40 px-2.5 py-0.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
                4-Model Benchmark • SegFormer-B2 Fusion
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 4 & 5: Agentic Adaptive Training + Best Intern Award */}
      {activeStage >= 3 && (
        <mesh ref={ringRef} position={[-0.1, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.02, 12, 64]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.85} />
        </mesh>
      )}

      {activeStage >= 4 && (
        <>
          <DataParticles
            points={[
              [-0.1, 0.2, 0],
              [1.2, 0.8, 0.2],
              [2.2, 1.4, 0.5],
            ]}
            color="#fbbf24"
            count={12}
            playing={playing}
          />
          {showLabels && (
            <Html position={[1.9, 1.65, 0.5]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-amber-400/60 bg-black/88 px-3 py-2 text-[10px] font-mono text-amber-200 whitespace-nowrap shadow-xl">
                ★ Best Intern Award • IIT Patna (LLM Geo Reports)
              </div>
            </Html>
          )}
        </>
      )}
    </group>
  );
}
