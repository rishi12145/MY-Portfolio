"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [0, 2.2, 5.4], target: [0, 0.1, 0] },      // 0: DDR5 DIMM Module
  { position: [-1.8, 2.0, 4.6], target: [-0.8, 0.1, 0] }, // 1: Read/Write/Refresh Commands
  { position: [0.4, 2.4, 4.2], target: [0.2, 0.2, 0] },   // 2: Command Scheduling
  { position: [1.5, 2.0, 4.4], target: [1.2, 0, 0] },     // 3: Memory Bank Transfers
  { position: [0, 1.4, 5.2], target: [0, -0.3, 0] },      // 4: Timing Analysis Diagram
  { position: [0.2, 2.3, 6.4], target: [0, 0.1, 0] },     // 5: Full DDR5 System
];

export function DDR5ControllerScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const bankRefs = useRef<(THREE.Mesh | null)[]>([]);

  const waveformPoints = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const x = -2.4 + (i / 24) * 4.8;
      const y = i % 2 === 0 ? -0.95 : -0.7;
      pts.push(new THREE.Vector3(x, y, 0.6));
      if (i < 24) {
        const nextX = -2.4 + ((i + 1) / 24) * 4.8;
        pts.push(new THREE.Vector3(nextX, y, 0.6));
      }
    }
    return pts;
  }, []);

  useFrame((state) => {
    if (!playing) return;
    const activeIdx = Math.floor(state.clock.elapsedTime * 3.5) % 8;
    bankRefs.current.forEach((m, idx) => {
      if (!m) return;
      const mat = m.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = idx === activeIdx ? 1.25 : 0.22;
    });
  });

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 1: 3D DDR5 Memory DIMM Module PCB */}
      <group position={[0, 0.35, 0]}>
        <mesh castShadow>
          <boxGeometry args={[4.6, 1.15, 0.14]} />
          <meshStandardMaterial color="#061626" metalness={0.5} roughness={0.4} />
        </mesh>

        {/* Gold Edge Connector Pins */}
        {Array.from({ length: 18 }, (_, i) => (
          <mesh key={i} position={[-2.05 + i * 0.24, -0.62, 0]}>
            <boxGeometry args={[0.12, 0.14, 0.16]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.95} roughness={0.18} />
          </mesh>
        ))}

        {/* 8 Internal DRAM Bank Chips */}
        {Array.from({ length: 8 }, (_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              bankRefs.current[idx] = el;
            }}
            position={[-1.75 + idx * 0.5, 0.05, 0.1]}
          >
            <boxGeometry args={[0.38, 0.72, 0.08]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive={idx % 3 === 0 ? "#38bdf8" : idx % 3 === 1 ? "#10b981" : "#f59e0b"}
              emissiveIntensity={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* Stage 2 & 3: Read / Write / Refresh Command Scheduler */}
      {activeStage >= 1 && (
        <group position={[-1.6, 1.35, 0]}>
          {[
            { x: 0, label: "READ", col: "#38bdf8" },
            { x: 1.5, label: "WRITE", col: "#10b981" },
            { x: 3.0, label: "REFRESH", col: "#f59e0b" },
          ].map((cmd) => (
            <group key={cmd.label} position={[cmd.x, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.85, 0.34, 0.2]} />
                <meshStandardMaterial color={cmd.col} emissive={cmd.col} emissiveIntensity={0.55} />
              </mesh>
              {showLabels && (
                <Html position={[0, 0, 0.15]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                  <div className="text-[9px] font-mono font-bold text-white whitespace-nowrap">{cmd.label}</div>
                </Html>
              )}
            </group>
          ))}
        </group>
      )}

      {/* Stage 4: Data Movement Between Controller & Memory Banks */}
      {activeStage >= 3 && (
        <DataParticles
          points={[
            [-1.8, 1.1, 0.2],
            [0, 0.45, 0.2],
            [1.8, 0.45, 0.2],
          ]}
          color="#38bdf8"
          count={14}
          playing={playing}
        />
      )}

      {/* Stage 5 & 6: Animated Clock & Command Timing Waveform */}
      {activeStage >= 4 && (
        <group>
          <Line points={waveformPoints} color="#22d3ee" lineWidth={2} />
          {showLabels && (
            <Html position={[0, -1.25, 0.6]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-cyan-400/50 bg-black/88 px-3 py-1.5 text-[10px] font-mono text-cyan-200 whitespace-nowrap">
                50+ Timing Scenarios • 20+ Configurable Parameters
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
