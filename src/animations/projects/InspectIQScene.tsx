"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { NeuralNetwork } from "../shared/NeuralNetwork";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [-2.8, 2.3, 5.4], target: [-2.2, 0.2, 0] },   // 0: Multi-View Rig Capture (C1-C5)
  { position: [-2.1, 1.9, 4.3], target: [-2.1, 0.25, 0] },  // 1: Camera Quality & Sharpness Gate
  { position: [-0.1, 2.0, 5.5], target: [0.1, 0.3, 0] },    // 2: Dual Vision (YOLO11s + WideResNet50-2)
  { position: [1.5, 1.6, 4.9], target: [1.5, 0.2, 0] },     // 3: Calibrated Logistic Fusion
  { position: [2.7, 2.2, 5.4], target: [2.4, 0.4, 0] },     // 4: LangGraph 13-Tool Investigation Loop
  { position: [3.6, 1.8, 5.0], target: [3.4, 0.2, 0] },     // 5: PASS / REJECT / REVIEW Decision Gate
  { position: [0.7, 2.6, 8.6], target: [0.6, 0.25, 0] },    // 6: Full System Overview & Benchmarks
];

const CAMERA_ANGLES = [0, 1.25, 2.5, 3.75, 5.0];

export function InspectIQScene({ activeStage, progress, playing, showLabels }: SceneRuntimeProps) {
  const stageRef = useRef<THREE.Group>(null);
  const scanBeamRef = useRef<THREE.Mesh>(null);
  const defectGlowRef = useRef<THREE.Mesh>(null);
  const agentRingRef = useRef<THREE.Group>(null);
  const fusionCoreRef = useRef<THREE.Mesh>(null);

  const memoryBankOffsets = useMemo(
    () => [-0.42, -0.14, 0.14, 0.42],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (playing && stageRef.current) {
      stageRef.current.rotation.y += dt * 0.28;
    }
    if (playing && scanBeamRef.current) {
      scanBeamRef.current.position.x = -2.2 + Math.sin(t * 2.1) * 0.65;
    }
    if (defectGlowRef.current) {
      const pulse = playing ? 0.65 + 0.35 * Math.sin(t * 4.2) : 0.8;
      const mat = defectGlowRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = pulse * 1.4;
    }
    if (playing && agentRingRef.current) {
      agentRingRef.current.rotation.z += dt * 0.36;
    }
    if (playing && fusionCoreRef.current) {
      fusionCoreRef.current.rotation.y += dt * 0.85;
      fusionCoreRef.current.rotation.x = Math.sin(t * 0.9) * 0.25;
    }
  });

  const decisionActive = activeStage >= 5;

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 0 & 1: Industrial PCB Turntable + 5 Camera Angles (C1-C5) + Quality Check */}
      <group position={[-2.2, 0.05, 0]}>
        {/* Inspection Platform Base */}
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[1.25, 1.38, 0.14, 32]} />
          <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.3} />
        </mesh>

        {/* Rotating Industrial Component / PCB Assembly */}
        <group ref={stageRef}>
          <mesh position={[0, -0.18, 0]}>
            <boxGeometry args={[1.32, 0.08, 0.98]} />
            <meshStandardMaterial color="#0c2a3a" metalness={0.45} roughness={0.42} />
          </mesh>
          {/* Central IC Module */}
          <mesh position={[0, -0.07, 0]}>
            <boxGeometry args={[0.48, 0.12, 0.44]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.28} />
          </mesh>
          {/* SMD Pins & Capacitive Array */}
          {[-0.44, 0.44].map((xPos, i) => (
            <mesh key={i} position={[xPos, -0.09, -0.2]}>
              <boxGeometry args={[0.16, 0.09, 0.22]} />
              <meshStandardMaterial color="#334155" metalness={0.82} roughness={0.25} />
            </mesh>
          ))}

          {/* Anomaly Defect Zone + YOLO11s Bounding Marker */}
          <mesh ref={defectGlowRef} position={[0.36, -0.08, 0.24]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial
              color="#f43f5e"
              emissive="#fb7185"
              emissiveIntensity={1.1}
              roughness={0.25}
            />
          </mesh>

          {activeStage >= 2 && (
            <mesh position={[0.36, -0.06, 0.24]}>
              <boxGeometry args={[0.34, 0.2, 0.34]} />
              <meshBasicMaterial color="#22d3ee" wireframe />
            </mesh>
          )}
        </group>

        {/* Multi-View Camera Ring C1-C5 */}
        {CAMERA_ANGLES.map((ang, idx) => {
          const activeCam = Math.floor(progress * 10) % 5 === idx;
          return (
            <group
              key={idx}
              position={[Math.cos(ang) * 1.15, 0.85, Math.sin(ang) * 0.88]}
            >
              <mesh>
                <cylinderGeometry args={[0.07, 0.09, 0.16, 12]} />
                <meshStandardMaterial
                  color={activeCam ? "#38bdf8" : "#475569"}
                  emissive={activeCam ? "#22d3ee" : "#000000"}
                  emissiveIntensity={activeCam ? 0.9 : 0}
                  metalness={0.8}
                />
              </mesh>
            </group>
          );
        })}

        {showLabels && (
          <Html position={[0, -0.78, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
            <div className="rounded bg-black/85 border border-cyan-400/45 px-2.5 py-0.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
              {activeStage === 1
                ? "Camera Quality Gate (256x256 Blur & Exposure)"
                : "Multi-View Product Capture (C1–C5)"}
            </div>
          </Html>
        )}
      </group>

      {/* Stage 1: Moving Optical Quality Inspection Beam */}
      {activeStage >= 1 && (
        <mesh ref={scanBeamRef} position={[-2.2, 0.25, 0]}>
          <boxGeometry args={[0.04, 0.92, 1.15]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
        </mesh>
      )}

      {/* Stage 2: Complementary Dual Vision Branches (YOLO11s + WideResNet50-2) */}
      {activeStage >= 2 && (
        <group position={[0.05, 0.15, 0]}>
          <DataParticles
            points={[
              [-1.25, 0.1, 0],
              [-0.1, 0.65, -0.2],
              [1.45, 0.2, 0],
            ]}
            color="#38bdf8"
            count={10}
            playing={playing}
          />
          <DataParticles
            points={[
              [-1.25, 0.1, 0],
              [-0.1, -0.45, 0.2],
              [1.45, 0.2, 0],
            ]}
            color="#a855f7"
            count={10}
            playing={playing}
          />

          {/* Branch A: YOLO11s Detector Network */}
          <group position={[-0.05, 0.72, -0.22]}>
            <NeuralNetwork
              layers={[3, 4, 2]}
              scale={0.42}
              colorA="#22d3ee"
              colorB="#3b82f6"
              playing={playing}
            />
            {showLabels && (
              <Html position={[0, -0.62, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                <div className="rounded bg-black/85 border border-sky-400/45 px-2 py-0.5 text-[9px] font-mono text-sky-200 whitespace-nowrap">
                  Branch A: YOLO11s (640x640)
                </div>
              </Html>
            )}
          </group>

          {/* Branch B: WideResNet50-2 + 150 Feature Memory Banks */}
          <group position={[-0.05, -0.52, 0.22]}>
            {memoryBankOffsets.map((zOff, i) => (
              <mesh key={i} position={[i * 0.22 - 0.33, 0, zOff * 0.35]}>
                <boxGeometry args={[0.14, 0.42, 0.46]} />
                <meshStandardMaterial
                  color="#581c87"
                  emissive="#a855f7"
                  emissiveIntensity={0.48}
                  metalness={0.5}
                />
              </mesh>
            ))}
            {showLabels && (
              <Html position={[0, -0.55, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                <div className="rounded bg-black/85 border border-violet-400/45 px-2 py-0.5 text-[9px] font-mono text-violet-200 whitespace-nowrap">
                  Branch B: WideResNet50-2 (150 Banks)
                </div>
              </Html>
            )}
          </group>
        </group>
      )}

      {/* Stage 3: Calibrated Logistic Fusion Node */}
      {activeStage >= 3 && (
        <group position={[1.5, 0.2, 0]}>
          <mesh ref={fusionCoreRef}>
            <octahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial
              color="#3b82f6"
              emissive="#22d3ee"
              emissiveIntensity={0.75}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.56, 0.025, 10, 32]} />
            <meshBasicMaterial color="#60a5fa" />
          </mesh>
          {showLabels && (
            <Html position={[0, -0.82, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-blue-400/45 px-2 py-0.5 text-[9px] font-mono text-blue-200 whitespace-nowrap">
                Calibrated Logistic Fusion (96.17% AUROC)
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 4: Stateful LangGraph Investigation Loop (13 Tools + Feedback Arc) */}
      {activeStage >= 4 && (
        <group position={[2.65, 0.32, 0]}>
          <DataParticles
            points={[
              [1.85, 0.2, 0],
              [2.65, 0.32, 0],
              [3.55, 0.2, 0],
            ]}
            color="#34d399"
            count={9}
            playing={playing}
          />
          <group ref={agentRingRef}>
            {Array.from({ length: 13 }).map((_, idx) => {
              const a = (idx / 13) * Math.PI * 2;
              return (
                <mesh key={idx} position={[Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0]}>
                  <sphereGeometry args={[0.065, 10, 10]} />
                  <meshStandardMaterial
                    color={idx % 3 === 0 ? "#22d3ee" : "#8b5cf6"}
                    emissive={idx % 3 === 0 ? "#22d3ee" : "#8b5cf6"}
                    emissiveIntensity={0.85}
                  />
                </mesh>
              );
            })}
            <mesh>
              <torusGeometry args={[0.62, 0.015, 8, 42]} />
              <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} />
            </mesh>
          </group>
          {showLabels && (
            <Html position={[0, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-cyan-400/50 px-2.5 py-0.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
                LangGraph Loop • 13 Investigation Tools
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 5 & 6: PASS / REVIEW / REJECT Decision Gate + Persistent Evidence Output */}
      {decisionActive && (
        <group position={[3.8, 0.2, 0]}>
          {[
            { y: 0.56, label: "PASS", col: "#10b981", active: false },
            { y: 0.0, label: "REVIEW", col: "#f59e0b", active: false },
            { y: -0.56, label: "REJECT", col: "#f43f5e", active: true },
          ].map((node) => (
            <group key={node.label} position={[0, node.y, 0]}>
              <mesh>
                <boxGeometry args={[0.52, 0.26, 0.24]} />
                <meshStandardMaterial
                  color={node.col}
                  emissive={node.col}
                  emissiveIntensity={node.active ? 0.95 : 0.35}
                />
              </mesh>
              {showLabels && (
                <Html position={[0.58, 0, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                  <div className="rounded bg-black/85 border border-white/15 px-1.5 py-0.5 text-[8.5px] font-mono text-white whitespace-nowrap">
                    {node.label}
                  </div>
                </Html>
              )}
            </group>
          ))}

          {activeStage >= 6 && showLabels && (
            <Html position={[-1.4, 1.55, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-cyan-400/60 bg-black/90 px-3 py-1.5 text-center whitespace-nowrap">
                <div className="text-[10px] font-mono text-cyan-200">
                  96.17% AUROC • 97.22% Recall • ~677 ms CPU
                </div>
                <div className="text-[8px] font-mono text-slate-400 mt-0.5">
                  FastAPI + SQLite + Checkpoints (Illustrative 3D Flow)
                </div>
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
