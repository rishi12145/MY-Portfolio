"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { EarthModel } from "../shared/EarthModel";
import { SatelliteModel } from "../shared/SatelliteModel";
import { MountainTerrain } from "../shared/MountainTerrain";
import { NeuralNetwork } from "../shared/NeuralNetwork";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [0, 1.8, 7.2], target: [0, 0.1, 0] },        // 0: Earth & Satellite Intro
  { position: [-1.4, 2.2, 5.8], target: [0.2, 0.2, 0] },    // 1: Satellite Observation
  { position: [1.6, 2.1, 5.4], target: [0.4, 0.2, 0] },     // 2: Multi-Temporal InSAR (6/12/18d)
  { position: [0.8, 1.5, 4.1], target: [0.35, 0.25, 0] },   // 3: Terrain Analysis Zoom
  { position: [-0.8, 1.8, 5.2], target: [0.6, 0.2, 0] },    // 4: AI Segmentation (SegFormer-B2)
  { position: [1.2, 2.2, 4.4], target: [0.35, 0.3, 0] },    // 5: Area Estimation
  { position: [0.4, 1.7, 6.2], target: [1.2, 0.2, 0] },     // 6: Geological Reporting
];

export function LandslideScene({ progress, activeStage, playing, showLabels }: SceneRuntimeProps) {
  const satOrbitRef = useRef<THREE.Group>(null);
  const stageTime = useRef(0);

  useFrame((_, delta) => {
    if (playing) stageTime.current += Math.min(delta, 0.05);
    if (satOrbitRef.current) {
      const baseAngle = activeStage <= 1 ? progress * Math.PI * 2.2 : 1.1 + Math.sin(stageTime.current * 0.8) * 0.25;
      satOrbitRef.current.position.set(
        Math.cos(baseAngle) * 2.55,
        1.75 + Math.sin(baseAngle * 0.7) * 0.25,
        Math.sin(baseAngle) * 1.45
      );
      satOrbitRef.current.lookAt(0, -0.2, 0);
    }
  });

  const showInSAR = activeStage >= 2 && activeStage <= 4;
  const displacement = activeStage >= 3 ? Math.min(1, (progress - 0.35) * 3) : 0;
  const showSegmentation = activeStage >= 4;
  const showReport = activeStage >= 6;

  const insarLayers = useMemo(
    () => [
      { y: 1.05, label: "6-day Baseline", color: "#38bdf8" },
      { y: 1.35, label: "12-day Baseline", color: "#818cf8" },
      { y: 1.65, label: "18-day Baseline", color: "#f472b6" },
    ],
    []
  );

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Distant 3D Earth in background */}
      <EarthModel
        radius={1.65}
        position={[-3.2, -0.35, -3.4]}
        rotationSpeed={0.07}
        playing={playing}
      />

      {/* Orbiting Multi-Part SAR Satellite */}
      <group ref={satOrbitRef} position={[2.2, 1.8, 0]}>
        <SatelliteModel
          scale={0.78}
          beamActive={activeStage >= 1 && activeStage <= 4}
          beamLength={2.3}
          beamOpacity={activeStage === 1 ? 0.32 : 0.18}
        />
      </group>

      {/* Detailed 3D Mountainous Terrain with Deformation & Landslide Heatmap */}
      <MountainTerrain
        position={[-0.1, -0.55, 0]}
        scale={0.92}
        displacement={displacement}
        showHeatmap={showSegmentation}
        heatmapOpacity={activeStage >= 5 ? 0.85 : 0.55}
        showBoundary={activeStage >= 5}
      />

      {/* Stage 3: Multi-Temporal InSAR Coherence & Cos/Sin Phase Layers */}
      {showInSAR &&
        insarLayers.map((layer) => (
          <group key={layer.label} position={[-0.1, layer.y, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[2.1, 1.55]} />
              <meshBasicMaterial
                color={layer.color}
                transparent
                opacity={0.16}
                side={THREE.DoubleSide}
              />
            </mesh>
            {showLabels && (
              <Html position={[1.25, 0, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                <div className="rounded bg-black/80 border border-white/15 px-2 py-0.5 text-[9px] font-mono text-slate-200 whitespace-nowrap">
                  {layer.label}
                </div>
              </Html>
            )}
          </group>
        ))}

      {/* Stage 5: SegFormer-B2 Multi-Scale Feature Fusion Network */}
      {activeStage >= 4 && (
        <group position={[2.45, 0.35, -0.4]}>
          <NeuralNetwork
            layers={[3, 5, 4, 2]}
            scale={0.58}
            colorA="#38bdf8"
            colorB="#f97316"
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -1.15, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-cyan-400/40 px-2.5 py-0.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
                SegFormer-B2 • BCE+Dice • Adaptive Framework
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 7: Data Transmission to Geological Reporting Intelligence Terminal */}
      {showReport && (
        <>
          <DataParticles
            points={[
              [0.3, 0.2, 0],
              [1.5, 0.65, 0.1],
              [2.6, 0.3, 0.5],
            ]}
            color="#34d399"
            count={14}
            playing={playing}
          />
          <group position={[2.75, 0.2, 0.55]}>
            <mesh>
              <boxGeometry args={[1.4, 1.05, 0.08]} />
              <meshPhysicalMaterial
                color="#05131c"
                emissive="#10b981"
                emissiveIntensity={0.28}
                roughness={0.2}
                metalness={0.5}
              />
            </mesh>
            {showLabels && (
              <Html position={[0, 0, 0.08]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
                <div className="w-44 rounded-xl border border-emerald-400/50 bg-black/88 p-2.5 text-[10px] font-mono text-slate-200 shadow-lg">
                  <div className="text-emerald-300 font-semibold mb-1">LLM Geological Report</div>
                  <div>• InSAR 6/12/18d Fused</div>
                  <div>• Segmented Area + Heatmap</div>
                  <div>• Structured JSON Exported</div>
                </div>
              </Html>
            )}
          </group>
        </>
      )}
    </group>
  );
}
