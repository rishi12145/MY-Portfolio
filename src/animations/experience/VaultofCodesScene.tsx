"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [-2.6, 1.3, 4.8], target: [-2.0, 0, 0] },   // 0: User Prompt Input
  { position: [-0.8, 1.6, 5.2], target: [-0.7, 0.3, 0] }, // 1: Context Retrieval
  { position: [0.3, 1.4, 4.9], target: [0.2, 0, 0] },     // 2: LangChain Orchestration
  { position: [1.0, 1.7, 4.6], target: [0.8, 0, 0] },     // 3: Agent Reasoning Loop
  { position: [0.3, 1.5, 6.5], target: [0.3, 0, 0] },     // 4: Generated Response
];

export function VaultofCodesScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const coreRef = useRef<THREE.Mesh>(null);
  const loopRef = useRef<THREE.Group>(null);

  const memoryNodes = useMemo<[number, number, number][]>(
    () => [
      [-1.0, 0.9, -0.4],
      [-0.65, 1.25, 0.25],
      [-0.35, 0.85, -0.35],
      [-0.85, 1.05, 0.45],
    ],
    []
  );

  useFrame((_, delta) => {
    if (!playing) return;
    const dt = Math.min(delta, 0.05);
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.7;
      coreRef.current.rotation.x += dt * 0.35;
    }
    if (loopRef.current) {
      loopRef.current.rotation.z -= dt * 0.95;
    }
  });

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 1: User Query Input Terminal */}
      <group position={[-2.4, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.15, 0.95, 0.12]} />
          <meshStandardMaterial color="#0b1326" emissive="#38bdf8" emissiveIntensity={0.35} />
        </mesh>
        {showLabels && (
          <Html position={[0, -0.82, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
            <div className="rounded bg-black/80 border border-sky-400/40 px-2 py-0.5 text-[9px] font-mono text-sky-200 whitespace-nowrap">
              User Query (50+ Users)
            </div>
          </Html>
        )}
      </group>

      {/* Stage 2: Context Retrieval Vector Cluster */}
      {activeStage >= 1 && (
        <group>
          {memoryNodes.map((pos, i) => (
            <mesh key={i} position={pos}>
              <icosahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial color="#a78bfa" emissive="#8b5cf6" emissiveIntensity={0.85} />
            </mesh>
          ))}
          <DataParticles
            points={[
              [-0.75, 1.05, 0],
              [-0.25, 0.55, 0],
              [0.3, 0, 0],
            ]}
            color="#a78bfa"
            count={10}
            playing={playing}
          />
          {showLabels && (
            <Html position={[-0.75, 1.65, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-violet-400/40 px-2 py-0.5 text-[9px] font-mono text-violet-200 whitespace-nowrap">
                Context Workflows
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 3: LangChain Orchestration Core */}
      {activeStage >= 2 && (
        <group position={[0.3, 0, 0]}>
          <mesh ref={coreRef}>
            <torusKnotGeometry args={[0.45, 0.13, 100, 24]} />
            <meshPhysicalMaterial
              color="#1e1b4b"
              emissive="#8b5cf6"
              emissiveIntensity={0.65}
              metalness={0.85}
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          <DataParticles
            points={[
              [-1.8, 0, 0],
              [-0.7, 0, 0],
              [0.3, 0, 0],
            ]}
            color="#38bdf8"
            count={10}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -0.98, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-purple-400/40 px-2 py-0.5 text-[9px] font-mono text-purple-200 whitespace-nowrap">
                LangChain &amp; Prompt Routing
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 4: AI Agent Reasoning Loop */}
      {activeStage >= 3 && (
        <group ref={loopRef} position={[0.3, 0, 0]}>
          <mesh rotation={[Math.PI / 2.2, 0, 0]}>
            <torusGeometry args={[0.92, 0.02, 12, 64]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.9} />
          </mesh>
          <mesh position={[0.92, 0, 0]}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial color="#ffffff" emissive="#22d3ee" emissiveIntensity={1} />
          </mesh>
        </group>
      )}

      {/* Stage 5: Structured Q&A / Summarization / Content Generation Output */}
      {activeStage >= 4 && (
        <group position={[2.45, 0, 0]}>
          <DataParticles
            points={[
              [0.8, 0, 0],
              [1.6, 0, 0],
              [2.2, 0, 0],
            ]}
            color="#10b981"
            count={10}
            playing={playing}
          />
          <mesh>
            <boxGeometry args={[1.25, 1.0, 0.12]} />
            <meshStandardMaterial color="#051b18" emissive="#10b981" emissiveIntensity={0.4} />
          </mesh>
          {showLabels && (
            <Html position={[0, -0.88, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-emerald-400/50 bg-black/88 px-3 py-1.5 text-[10px] font-mono text-emerald-200 whitespace-nowrap">
                100+ Interactions • 80% Satisfaction
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
