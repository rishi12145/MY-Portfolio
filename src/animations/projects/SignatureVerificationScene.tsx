"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { NeuralNetwork } from "../shared/NeuralNetwork";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [-1.8, 1.9, 4.4], target: [-1.7, 0.5, 0] },   // 0: 3D Pen Writing Signature
  { position: [0, 1.8, 5.8], target: [0, 0.5, 0] },         // 1: Dual Signature Comparison
  { position: [0, 1.2, 5.2], target: [0, 0, 0] },           // 2: HOG / LBP / EfficientNet-B0 Features
  { position: [0.4, 1.1, 5.6], target: [0.2, -0.35, 0] },   // 3: Siamese Twin Branches
  { position: [2.4, 1.5, 4.6], target: [2.2, -0.2, 0] },    // 4: 3D Embedding Euclidean Distance
  { position: [0.5, 1.7, 6.6], target: [0.5, 0.1, 0] },     // 5: Final Verification Result
];

export function SignatureVerificationScene({ progress, activeStage, playing, showLabels }: SceneRuntimeProps) {
  const penRef = useRef<THREE.Group>(null);

  const { sigCurveA, sigPointsA, sigPointsB } = useMemo(() => {
    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];
    for (let i = 0; i <= 48; i++) {
      const u = i / 48;
      ptsA.push(
        new THREE.Vector3(
          -2.45 + u * 1.45,
          0.55 + Math.sin(u * Math.PI * 3.5) * 0.18 + Math.cos(u * 8) * 0.06,
          0.08
        )
      );
      ptsB.push(
        new THREE.Vector3(
          -2.45 + u * 1.45,
          -0.65 + Math.sin(u * Math.PI * 3.5 + 0.35) * 0.16 - u * 0.08,
          0.08
        )
      );
    }
    return {
      sigCurveA: new THREE.CatmullRomCurve3(ptsA),
      sigPointsA: ptsA,
      sigPointsB: ptsB,
    };
  }, []);

  const visibleCountA = Math.max(2, Math.floor(Math.min(1, progress * 5.2) * sigPointsA.length));

  useFrame(() => {
    if (!penRef.current) return;
    if (activeStage === 0) {
      const u = Math.min(0.99, progress * 5.2);
      const pt = sigCurveA.getPointAt(u);
      penRef.current.visible = true;
      penRef.current.position.set(pt.x + 0.12, pt.y + 0.42, pt.z + 0.18);
    } else {
      penRef.current.visible = false;
    }
  });

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Reference Signature Digital Pad */}
      <mesh position={[-1.72, 0.55, 0]}>
        <boxGeometry args={[1.85, 0.85, 0.08]} />
        <meshStandardMaterial color="#0b1326" emissive="#0369a1" emissiveIntensity={0.22} />
      </mesh>
      <Line points={sigPointsA.slice(0, visibleCountA)} color="#38bdf8" lineWidth={3} />

      {/* 3D Pen Writing Illustrative Signature */}
      <group ref={penRef} rotation={[0.45, 0, -0.35]}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.72, 16]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.18, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.045, 0.18, 16]} />
          <meshStandardMaterial color="#38bdf8" emissive="#22d3ee" emissiveIntensity={0.9} />
        </mesh>
      </group>

      {/* Stage 2: Second Probe Signature Pad */}
      {activeStage >= 1 && (
        <group>
          <mesh position={[-1.72, -0.65, 0]}>
            <boxGeometry args={[1.85, 0.85, 0.08]} />
            <meshStandardMaterial color="#0b1326" emissive="#9333ea" emissiveIntensity={0.22} />
          </mesh>
          <Line points={sigPointsB} color="#f472b6" lineWidth={3} />
        </group>
      )}

      {/* Stage 3 & 4: Twin Shared-Weight Siamese Branches (EfficientNet-B0 + HOG + LBP + PCA) */}
      {activeStage >= 2 && (
        <group position={[0.25, 0, 0]}>
          <NeuralNetwork layers={[3, 4, 3]} position={[0, 0.55, 0]} scale={0.55} colorA="#38bdf8" colorB="#60a5fa" playing={playing} />
          <NeuralNetwork layers={[3, 4, 3]} position={[0, -0.65, 0]} scale={0.55} colorA="#f472b6" colorB="#a855f7" playing={playing} />
          {showLabels && (
            <Html position={[0, -1.35, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-violet-400/40 px-2.5 py-0.5 text-[9px] font-mono text-violet-200 whitespace-nowrap">
                Shared-Weight Siamese + Triplet Loss
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 5 & 6: 3D Embedding Space, Euclidean Distance & Verification Threshold */}
      {activeStage >= 4 && (
        <group position={[2.45, -0.05, 0]}>
          {/* Threshold Hypersphere */}
          <mesh>
            <sphereGeometry args={[0.85, 24, 24]} />
            <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.25} />
          </mesh>
          {/* Embedding Points */}
          <mesh position={[-0.32, 0.25, 0.1]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1} />
          </mesh>
          <mesh position={[0.48, -0.28, -0.15]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={1} />
          </mesh>
          <Line
            points={[new THREE.Vector3(-0.32, 0.25, 0.1), new THREE.Vector3(0.48, -0.28, -0.15)]}
            color="#facc15"
            lineWidth={2}
          />
          {showLabels && (
            <Html position={[0, -1.25, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-cyan-400/45 bg-black/88 px-3 py-2 text-[10px] font-mono text-slate-200 whitespace-nowrap">
                <div className="text-cyan-300 font-semibold">Prototype Euclidean Verification</div>
                <div>3,460 Samples • 81.5% Acc • 0.908 AUC</div>
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
