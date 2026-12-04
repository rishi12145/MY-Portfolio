"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [-4.2, 1.4, 4.6], target: [-4.0, 0.1, 0] },   // 0: Original Image
  { position: [-2.4, 1.3, 4.7], target: [-2.2, 0.1, 0] },   // 1: Image Preprocessing
  { position: [-0.3, 1.4, 5.0], target: [-0.2, 0.1, 0] },   // 2: CNN Feature Extraction
  { position: [1.8, 1.6, 5.2], target: [1.8, 0.25, 0] },    // 3: Architecture Comparison
  { position: [3.6, 1.4, 4.9], target: [3.6, 0.15, 0] },    // 4: Forgery Classification
  { position: [0.3, 1.9, 9.2], target: [0.3, 0.25, 0] },    // 5: Research Output (Full Pipeline)
];

function createSyntheticForensicSampleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Conceptual authentic gradient backdrop
    const sky = ctx.createLinearGradient(0, 0, 0, 120);
    sky.addColorStop(0, "#0f172a");
    sky.addColorStop(1, "#1e3a8a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 256, 192);

    // Conceptual ground + geometric structure silhouette
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 124, 256, 68);
    ctx.fillStyle = "#334155";
    ctx.fillRect(28, 64, 72, 60);
    ctx.fillStyle = "#475569";
    ctx.fillRect(42, 46, 44, 18);

    // Conceptual spliced region insert (distinct lighting & edge discrepancy)
    ctx.fillStyle = "rgba(139, 92, 246, 0.35)";
    ctx.fillRect(142, 52, 74, 68);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(142, 52, 74, 68);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function IIITResearchScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const scanBarRef = useRef<THREE.Mesh>(null);
  const kernelRef = useRef<THREE.Mesh>(null);
  const resRingRef = useRef<THREE.Mesh>(null);
  const denseGroupRef = useRef<THREE.Group>(null);
  const outputBeaconRef = useRef<THREE.Mesh>(null);

  const sampleTex = useMemo(() => createSyntheticForensicSampleTexture(), []);

  useEffect(() => {
    return () => {
      sampleTex.dispose();
    };
  }, [sampleTex]);

  useFrame((state, delta) => {
    if (!playing) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    if (scanBarRef.current) {
      scanBarRef.current.position.y = Math.sin(t * 2.1) * 0.55;
    }
    if (kernelRef.current) {
      kernelRef.current.position.y = Math.cos(t * 2.4) * 0.35;
      kernelRef.current.rotation.y += dt * 1.4;
    }
    if (resRingRef.current) {
      resRingRef.current.rotation.z += dt * 0.8;
    }
    if (denseGroupRef.current) {
      denseGroupRef.current.position.y = 0.06 + Math.sin(t * 1.8) * 0.05;
    }
    if (outputBeaconRef.current) {
      outputBeaconRef.current.rotation.y += dt * 0.9;
      outputBeaconRef.current.rotation.x = Math.sin(t * 0.9) * 0.2;
    }
  });

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 0: Original Image Input Sample */}
      <group position={[-4.0, 0.1, 0]}>
        <mesh>
          <boxGeometry args={[1.45, 1.08, 0.08]} />
          <meshStandardMaterial map={sampleTex} roughness={0.45} metalness={0.15} />
        </mesh>
        <mesh ref={scanBarRef} position={[0, 0, 0.06]}>
          <boxGeometry args={[1.5, 0.045, 0.03]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.4} />
        </mesh>
        {showLabels && (
          <Html position={[0, -0.82, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
            <div className="rounded bg-black/82 border border-sky-400/45 px-2 py-0.5 text-[9px] font-mono text-sky-200 whitespace-nowrap">
              Original Image (CASIA 2.0)
            </div>
          </Html>
        )}
      </group>

      {/* Stage 1: Image Preprocessing (Tensor normalization + channel filtering) */}
      {activeStage >= 1 && (
        <group position={[-2.2, 0.1, 0]}>
          {[
            { z: -0.22, col: "#3b82f6" },
            { z: 0, col: "#22d3ee" },
            { z: 0.22, col: "#8b5cf6" },
          ].map((plane, idx) => (
            <mesh key={idx} position={[idx * 0.14 - 0.14, 0, plane.z]}>
              <boxGeometry args={[0.07, 1.15, 0.86]} />
              <meshPhysicalMaterial
                color="#091224"
                emissive={plane.col}
                emissiveIntensity={0.45}
                transparent
                opacity={0.74}
              />
            </mesh>
          ))}
          <DataParticles
            points={[
              [-3.25, 0.1, 0],
              [-2.2, 0.1, 0],
              [-0.8, 0.1, 0],
            ]}
            color="#38bdf8"
            count={10}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -0.82, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/82 border border-cyan-400/45 px-2 py-0.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
                OpenCV &amp; TensorFlow Preprocessing
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 2: CNN Feature Extraction Volume Pyramid */}
      {activeStage >= 2 && (
        <group position={[-0.2, 0.1, 0]}>
          {[
            { x: -0.52, s: 1.05, d: 0.16, col: "#3b82f6" },
            { x: -0.18, s: 0.82, d: 0.22, col: "#6366f1" },
            { x: 0.18, s: 0.62, d: 0.28, col: "#8b5cf6" },
            { x: 0.56, s: 0.44, d: 0.34, col: "#a855f7" },
          ].map((blk, i) => (
            <mesh key={i} position={[blk.x, 0, 0]}>
              <boxGeometry args={[blk.d, blk.s, blk.s]} />
              <meshStandardMaterial
                color={blk.col}
                emissive={blk.col}
                emissiveIntensity={0.42}
                roughness={0.3}
              />
            </mesh>
          ))}
          <mesh ref={kernelRef} position={[-0.35, 0, 0.45]}>
            <boxGeometry args={[0.18, 0.18, 0.18]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
          </mesh>
          <DataParticles
            points={[
              [0.4, 0.1, 0],
              [1.25, 0.2, 0],
            ]}
            color="#a78bfa"
            count={8}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -0.82, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/82 border border-indigo-400/45 px-2 py-0.5 text-[9px] font-mono text-indigo-200 whitespace-nowrap">
                CNN Feature Extraction
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 3: Comparative Architecture Benchmarking (ResNet50, InceptionV3, DenseNet201) */}
      {activeStage >= 3 && (
        <group position={[1.8, 0.1, 0]}>
          {/* ResNet50: Residual block + skip connection torus */}
          <group position={[-0.78, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.18, 0.18, 0.95, 20]} />
              <meshStandardMaterial color="#64748b" emissive="#3b82f6" emissiveIntensity={0.3} />
            </mesh>
            <mesh ref={resRingRef} position={[0, 0.15, 0]}>
              <torusGeometry args={[0.28, 0.025, 10, 28]} />
              <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={0.85} />
            </mesh>
            {showLabels && (
              <Html position={[0, -0.75, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                <div className="rounded bg-black/80 border border-slate-400/35 px-1.5 py-0.5 text-[8px] font-mono text-slate-200 whitespace-nowrap">
                  ResNet50
                </div>
              </Html>
            )}
          </group>

          {/* InceptionV3: Multi-scale branch cluster */}
          <group position={[0, 0, 0]}>
            {[-0.14, 0, 0.14].map((xOff, idx) => (
              <mesh key={idx} position={[xOff, idx === 1 ? 0.1 : -0.05, 0]}>
                <boxGeometry args={[0.1, 0.72 + idx * 0.12, 0.14]} />
                <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.45} />
              </mesh>
            ))}
            {showLabels && (
              <Html position={[0, -0.75, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                <div className="rounded bg-black/80 border border-cyan-400/35 px-1.5 py-0.5 text-[8px] font-mono text-cyan-200 whitespace-nowrap">
                  InceptionV3
                </div>
              </Html>
            )}
          </group>

          {/* DenseNet201: Dense concatenated feature stack */}
          <group ref={denseGroupRef} position={[0.78, 0.06, 0]}>
            {[-0.25, 0, 0.25, 0.5].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0]}>
                <boxGeometry args={[0.4, 0.14, 0.4]} />
                <meshStandardMaterial color="#a855f7" emissive="#9333ea" emissiveIntensity={0.68} />
              </mesh>
            ))}
            {showLabels && (
              <Html position={[0, -0.8, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                <div className="rounded bg-black/85 border border-violet-400/60 px-1.5 py-0.5 text-[8px] font-mono text-violet-200 whitespace-nowrap">
                  DenseNet201
                </div>
              </Html>
            )}
          </group>
        </group>
      )}

      {/* Stage 4: Forgery Classification Decision Gate */}
      {activeStage >= 4 && (
        <group position={[3.6, 0.15, 0]}>
          <DataParticles
            points={[
              [2.6, 0.15, 0],
              [3.55, 0.15, 0],
            ]}
            color="#38bdf8"
            count={8}
            playing={playing}
          />
          {/* Authentic Node */}
          <mesh position={[0, 0.42, 0]}>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial color="#334155" emissive="#38bdf8" emissiveIntensity={0.35} />
          </mesh>
          {/* Spliced Forgery Detected Node */}
          <mesh position={[0, -0.32, 0]}>
            <octahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#c084fc" emissiveIntensity={0.9} />
          </mesh>
          {showLabels && (
            <Html position={[0, -0.92, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/82 border border-violet-400/45 px-2 py-0.5 text-[9px] font-mono text-violet-200 whitespace-nowrap">
                Forgery Classification (Authentic vs Spliced)
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 5: Research Output & ICVGIP 2025 Contribution */}
      {activeStage >= 5 && (
        <group position={[0.3, 1.75, 0]}>
          <mesh ref={outputBeaconRef}>
            <torusKnotGeometry args={[0.28, 0.06, 64, 12]} />
            <meshStandardMaterial color="#38bdf8" emissive="#8b5cf6" emissiveIntensity={0.8} metalness={0.6} roughness={0.25} />
          </mesh>
          {showLabels && (
            <Html position={[0, 0.62, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-violet-400/60 bg-black/88 px-3 py-1.5 text-center whitespace-nowrap">
                <div className="text-[10px] font-mono text-violet-200">
                  ICVGIP 2025 Paper Contribution • DenseNet201 99.42% (CASIA 2.0)
                </div>
                <div className="text-[8px] font-mono text-cyan-300/80 mt-0.5">
                  Conceptual 3D Research Workflow Visualization
                </div>
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
