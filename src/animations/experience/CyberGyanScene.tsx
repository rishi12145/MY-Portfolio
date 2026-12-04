"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [0, 3.4, 4.6], target: [0, 0, 0] },      // 0: 3D Integrated Circuit & PCB
  { position: [-2.2, 2.5, 4.5], target: [-0.4, 0, 0] }, // 1: Verilog HDL Synthesis
  { position: [0.5, 2.8, 4.2], target: [0, 0, 0] },     // 2: 30+ Attack Scenarios
  { position: [0, 3.2, 3.8], target: [0, 0, 0] },       // 3: Static Pattern Scanner
  { position: [0, 2.8, 5.4], target: [0, 0, 0] },       // 4: Hardened Circuit (+15% Security)
];

export function CyberGyanScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const scannerRef = useRef<THREE.Mesh>(null);
  const trojanRefs = useRef<(THREE.Mesh | null)[]>([]);

  const pins = useMemo(() => [-0.8, -0.4, 0, 0.4, 0.8], []);
  const gates = useMemo<[number, number, number][]>(
    () => [
      [-1.4, 0.14, -0.7],
      [-0.5, 0.14, -0.7],
      [0.6, 0.14, -0.7],
      [1.4, 0.14, -0.7],
      [-1.4, 0.14, 0.7],
      [1.4, 0.14, 0.7],
    ],
    []
  );

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.elapsedTime;
    if (scannerRef.current && activeStage === 3) {
      scannerRef.current.position.x = Math.sin(t * 2.2) * 1.9;
    }
    trojanRefs.current.forEach((mesh) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (activeStage === 2 || activeStage === 3) {
        mat.color.set("#ef4444");
        mat.emissive.set("#f43f5e");
        mat.emissiveIntensity = 0.8 + Math.abs(Math.sin(t * 5)) * 0.9;
      } else if (activeStage >= 4) {
        mat.color.set("#10b981");
        mat.emissive.set("#10b981");
        mat.emissiveIntensity = 0.55;
      } else {
        mat.color.set("#38bdf8");
        mat.emissive.set("#0284c7");
        mat.emissiveIntensity = 0.35;
      }
    });
  });

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Printed Circuit Board Substrate */}
      <mesh receiveShadow>
        <boxGeometry args={[4.4, 0.14, 2.8]} />
        <meshStandardMaterial color="#051b14" roughness={0.6} metalness={0.35} />
      </mesh>

      {/* Central Silicon Integrated Circuit Die + Gold Pins */}
      <group position={[0, 0.16, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.35, 0.18, 1.35]} />
          <meshPhysicalMaterial color="#0f172a" metalness={0.85} roughness={0.22} clearcoat={0.8} />
        </mesh>
        {pins.map((offset) => (
          <group key={offset}>
            <mesh position={[offset, -0.02, 0.74]}>
              <boxGeometry args={[0.1, 0.06, 0.18]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.95} roughness={0.2} />
            </mesh>
            <mesh position={[offset, -0.02, -0.74]}>
              <boxGeometry args={[0.1, 0.06, 0.18]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.95} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Logic Gates & Malicious Trojan Candidates */}
      {gates.map((pos, idx) => {
        const isSuspicious = idx === 1 || idx === 4;
        return (
          <mesh
            key={idx}
            ref={(el) => {
              if (isSuspicious) trojanRefs.current[idx] = el;
            }}
            position={pos}
          >
            <boxGeometry args={[0.38, 0.16, 0.34]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.35}
              metalness={0.65}
              roughness={0.25}
            />
          </mesh>
        );
      })}

      {/* Stage 2: Verilog HDL Synthesis Hologram */}
      {activeStage === 1 && showLabels && (
        <Html position={[-1.4, 0.85, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
          <div className="rounded-lg border border-cyan-400/50 bg-black/88 px-2.5 py-1.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
            Verilog HDL → RTL Logic Gate Netlist
          </div>
        </Html>
      )}

      {/* Stage 4: Static Analysis Malicious Pattern Scanner */}
      {activeStage === 3 && (
        <mesh ref={scannerRef} position={[0, 0.35, 0]}>
          <boxGeometry args={[0.14, 0.55, 2.75]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.45}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* Stage 5: Final Verified Security Metrics */}
      {activeStage >= 4 && showLabels && (
        <Html position={[0, 1.05, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
          <div className="rounded-xl border border-emerald-400/55 bg-black/90 px-3 py-2 text-[10px] font-mono text-emerald-200 whitespace-nowrap">
            30+ Attack Scenarios • 20+ Patterns Detected • +15% Security
          </div>
        </Html>
      )}
    </group>
  );
}
