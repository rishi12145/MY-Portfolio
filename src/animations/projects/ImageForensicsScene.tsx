"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [-2.4, 1.8, 5.2], target: [-2.1, 0, 0] },   // 0: Image Acquisition & Splicing
  { position: [-0.8, 1.5, 4.8], target: [-0.8, 0, 0] },   // 1: Preprocessing & Patches
  { position: [-1.5, 2.2, 4.2], target: [-1.8, 0.1, 0] }, // 2: Forensic Texture/Edge Analysis
  { position: [1.5, 1.6, 5.4], target: [1.5, 0, 0] },     // 3: ResNet50, InceptionV3, DenseNet201
  { position: [0.2, 1.8, 6.6], target: [0.3, 0, 0] },     // 4: Final Detection & ICVGIP Results
];

export function ImageForensicsScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const spliceRef = useRef<THREE.Mesh>(null);
  const densenetRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.elapsedTime;
    if (spliceRef.current) {
      spliceRef.current.position.y = activeStage === 0 ? Math.abs(Math.sin(t * 2)) * 0.25 + 0.15 : 0.15;
    }
    if (densenetRef.current && activeStage >= 3) {
      (densenetRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.7 + Math.abs(Math.sin(t * 2.5)) * 0.6;
    }
  });

  const models = [
    { x: 0.6, h: 1.35, color: "#64748b", label: "ResNet50" },
    { x: 1.65, h: 1.65, color: "#3b82f6", label: "InceptionV3" },
    { x: 2.7, h: 2.15, color: "#a855f7", label: "DenseNet201 (99.42%)" },
  ];

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 1 & 3: Original Image Plane + Conceptual Spliced Element */}
      <group position={[-2.1, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.1, 1.5, 0.08]} />
          <meshStandardMaterial color="#0f172a" emissive="#1d4ed8" emissiveIntensity={0.25} />
        </mesh>
        {/* Spliced Forged Region */}
        <mesh ref={spliceRef} position={[0.35, 0.15, 0.09]}>
          <boxGeometry args={[0.72, 0.56, 0.06]} />
          <meshStandardMaterial
            color={activeStage >= 2 ? "#ef4444" : "#38bdf8"}
            emissive={activeStage >= 2 ? "#f43f5e" : "#0284c7"}
            emissiveIntensity={activeStage >= 2 ? 0.95 : 0.4}
          />
        </mesh>
        {showLabels && (
          <Html position={[0, -1.15, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
            <div className="rounded bg-black/80 border border-white/15 px-2 py-0.5 text-[9px] font-mono text-slate-200 whitespace-nowrap">
              CASIA 2.0 • Conceptual Spliced Region
            </div>
          </Html>
        )}
      </group>

      {/* Stage 2: OpenCV Preprocessing Patch Matrix */}
      {activeStage >= 1 && (
        <group position={[-0.65, 0, 0]}>
          {[-0.4, 0, 0.4].map((y) =>
            [-0.2, 0.2].map((z) => (
              <mesh key={`${y}-${z}`} position={[0, y, z]}>
                <boxGeometry args={[0.26, 0.26, 0.26]} />
                <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={0.5} />
              </mesh>
            ))
          )}
        </group>
      )}

      {/* Stage 4 & 5: ResNet50, InceptionV3, DenseNet201 Architectural Comparison */}
      {activeStage >= 3 && (
        <group>
          <DataParticles
            points={[
              [-1.6, 0.15, 0.1],
              [-0.65, 0, 0],
              [1.65, 0, 0],
            ]}
            color="#a855f7"
            count={14}
            playing={playing}
          />
          {models.map((m, idx) => (
            <group key={m.label} position={[m.x, -0.75, 0]}>
              <mesh
                ref={idx === 2 ? densenetRef : undefined}
                position={[0, m.h / 2, 0]}
              >
                <boxGeometry args={[0.62, m.h, 0.62]} />
                <meshStandardMaterial
                  color={m.color}
                  emissive={m.color}
                  emissiveIntensity={idx === 2 ? 0.75 : 0.28}
                  metalness={0.7}
                  roughness={0.22}
                />
              </mesh>
              {showLabels && (
                <Html position={[0, -0.35, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                  <div className="rounded bg-black/85 border border-white/15 px-2 py-0.5 text-[9px] font-mono text-slate-200 whitespace-nowrap">
                    {m.label}
                  </div>
                </Html>
              )}
            </group>
          ))}
        </group>
      )}
    </group>
  );
}
