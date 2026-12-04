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
  { position: [-2.8, 1.1, 5.2], target: [-1.4, 0, 0] },  // 0: 3D Endoscope & GI Lumen
  { position: [-0.8, 1.3, 5.5], target: [-0.2, 0, 0] },  // 1: ResNet50 Encoder (L2-L4)
  { position: [0.3, 1.0, 4.6], target: [0.3, 0, 0] },    // 2: Compressed Bottleneck
  { position: [1.6, 1.2, 5.2], target: [1.4, 0, 0] },    // 3: ConvTranspose Decoder
  { position: [2.4, 1.4, 4.5], target: [2.4, 0, 0] },    // 4: MSE + SSIM Error & Heatmap
  { position: [0.2, 1.5, 6.8], target: [0.4, 0, 0] },    // 5: Final Comparison & Metrics
];

export function MedicalAnomalyScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const scopeRef = useRef<THREE.Group>(null);
  const anomalyGlowRef = useRef<THREE.Mesh>(null);
  const bottleneckRef = useRef<THREE.Mesh>(null);

  const lumenRings = useMemo(() => [-2.8, -2.35, -1.9, -1.45], []);

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.elapsedTime;
    if (scopeRef.current) {
      scopeRef.current.position.x = -3.35 + Math.sin(t * 0.9) * 0.25;
    }
    if (anomalyGlowRef.current) {
      const s = 1 + Math.sin(t * 3.2) * 0.14;
      anomalyGlowRef.current.scale.set(s, s, s);
    }
    if (bottleneckRef.current) {
      bottleneckRef.current.rotation.y = t * 1.1;
      bottleneckRef.current.rotation.x = t * 0.6;
    }
  });

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 1: 3D Endoscopic Camera & Illustrative GI Lumen */}
      <group position={[-2.2, 0, 0]}>
        {lumenRings.map((x, idx) => (
          <mesh key={x} position={[x + 2.1, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.72 + (idx % 2) * 0.05, 0.09, 16, 40]} />
            <meshStandardMaterial
              color="#9d174d"
              emissive="#be185d"
              emissiveIntensity={0.22}
              roughness={0.55}
              metalness={0.1}
            />
          </mesh>
        ))}

        {/* Articulated 3D Endoscope Probe */}
        <group ref={scopeRef} position={[-1.2, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.18, 1.4, 24]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.08, 24]} />
            <meshStandardMaterial color="#38bdf8" emissive="#22d3ee" emissiveIntensity={1.2} />
          </mesh>
          {/* Optical Capture Cone */}
          <mesh position={[0, 1.18, 0]}>
            <coneGeometry args={[0.55, 0.9, 24, 1, true]} />
            <meshBasicMaterial
              color="#7dd3fc"
              transparent
              opacity={activeStage === 0 ? 0.28 : 0.12}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>

        {showLabels && (
          <Html position={[0, -1.15, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
            <div className="rounded bg-black/80 border border-pink-400/40 px-2 py-0.5 text-[9px] font-mono text-pink-200 whitespace-nowrap">
              3D GI Endoscopy Capture
            </div>
          </Html>
        )}
      </group>

      {/* Stage 2: Pretrained ResNet50 Multi-Level Encoder (Layers 2, 3, 4) */}
      {activeStage >= 1 && (
        <group position={[-0.65, 0, 0]}>
          {[
            { x: -0.45, h: 1.35, color: "#60a5fa", label: "Layer 2" },
            { x: 0, h: 1.05, color: "#818cf8", label: "Layer 3" },
            { x: 0.45, h: 0.78, color: "#a78bfa", label: "Layer 4" },
          ].map((l) => (
            <mesh key={l.label} position={[l.x, 0, 0]}>
              <boxGeometry args={[0.24, l.h, l.h * 0.85]} />
              <meshPhysicalMaterial
                color="#0f172a"
                emissive={l.color}
                emissiveIntensity={activeStage === 1 ? 0.65 : 0.25}
                transparent
                opacity={0.78}
                roughness={0.2}
              />
            </mesh>
          ))}
          {showLabels && (
            <Html position={[0, -1.1, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-blue-400/40 px-2 py-0.5 text-[9px] font-mono text-blue-200 whitespace-nowrap">
                ResNet50 Encoder (L2-L4)
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 3: Latent Bottleneck Compression */}
      {activeStage >= 2 && (
        <group position={[0.45, 0, 0]}>
          <mesh ref={bottleneckRef}>
            <octahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#a855f7"
              emissiveIntensity={activeStage === 2 ? 1.2 : 0.45}
              metalness={0.8}
              roughness={0.18}
            />
          </mesh>
          <NeuralNetwork layers={[2, 3, 2]} scale={0.35} position={[0, 0.72, 0]} playing={playing} />
          {showLabels && (
            <Html position={[0, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-violet-400/40 px-2 py-0.5 text-[9px] font-mono text-violet-200 whitespace-nowrap">
                Bottleneck
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 4: ConvTranspose Decoder Reconstruction */}
      {activeStage >= 3 && (
        <group position={[1.45, 0, 0]}>
          {[
            { x: -0.32, h: 0.78, color: "#a78bfa" },
            { x: 0.06, h: 1.08, color: "#818cf8" },
            { x: 0.46, h: 1.38, color: "#38bdf8" },
          ].map((l, idx) => (
            <mesh key={idx} position={[l.x, 0, 0]}>
              <boxGeometry args={[0.24, l.h, l.h * 0.85]} />
              <meshPhysicalMaterial
                color="#0f172a"
                emissive={l.color}
                emissiveIntensity={activeStage === 3 ? 0.65 : 0.25}
                transparent
                opacity={0.78}
              />
            </mesh>
          ))}
          {showLabels && (
            <Html position={[0.05, -1.1, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-cyan-400/40 px-2 py-0.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
                ConvTranspose Decoder
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 5 & 6: Reconstruction Error + Anomaly Localization Heatmap + Verified Metrics */}
      {activeStage >= 4 && (
        <group position={[2.85, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.72, 0.72, 0.12, 36]} />
            <meshStandardMaterial color="#1e1b4b" emissive="#4338ca" emissiveIntensity={0.35} />
          </mesh>
          <mesh ref={anomalyGlowRef} position={[0.18, 0.08, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.26, 0.06, 16, 36]} />
            <meshStandardMaterial color="#f43f5e" emissive="#fb7185" emissiveIntensity={1.4} />
          </mesh>

          <DataParticles
            points={[
              [-5.0, 0, 0],
              [-2.0, 0, 0],
              [0, 0, 0],
            ]}
            color="#f472b6"
            count={14}
            playing={playing}
          />

          {showLabels && (
            <Html position={[0, -1.25, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-pink-400/45 bg-black/88 px-3 py-2 text-[10px] font-mono text-slate-200 whitespace-nowrap shadow-xl">
                <div className="text-pink-300 font-semibold">MSE + SSIM Error Heatmap</div>
                <div>Acc: 94.6% • F1: 93.16% • AUC: 0.9888</div>
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
