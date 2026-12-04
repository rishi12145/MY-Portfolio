"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [0, 2.2, 5.8], target: [0, 0.1, 0] },      // 0: Trading Floor & Candles
  { position: [-1.8, 1.8, 4.8], target: [-0.8, 0.2, 0] }, // 1: Buy/Sell Order Matching
  { position: [0.3, 2.5, 5.2], target: [0.3, 0, 0] },     // 2: WebSocket Terminals
  { position: [1.6, 1.8, 4.6], target: [1.5, 0.3, 0] },   // 3: Portfolio & P/L
  { position: [2.2, 2.0, 4.8], target: [2.0, 0.4, 0] },   // 4: Competitive Leaderboard
  { position: [0.3, 2.3, 6.6], target: [0.3, 0.2, 0] },   // 5: Live Exchange Overview
];

export function HoloTradeScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const candleRefs = useRef<(THREE.Mesh | null)[]>([]);

  const candles = useMemo(
    () => [
      { x: -2.2, h: 0.65, bull: true },
      { x: -1.8, h: 0.48, bull: false },
      { x: -1.4, h: 0.88, bull: true },
      { x: -1.0, h: 1.15, bull: true },
      { x: -0.6, h: 0.78, bull: false },
      { x: -0.2, h: 1.35, bull: true },
    ],
    []
  );

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.elapsedTime;
    candleRefs.current.forEach((m, idx) => {
      if (!m) return;
      const base = candles[idx]?.h ?? 0.8;
      m.scale.y = 0.85 + Math.abs(Math.sin(t * 1.8 + idx * 0.7)) * 0.45 * base;
    });
  });

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Trading Floor Base Platform */}
      <mesh position={[0, -0.75, 0]} receiveShadow>
        <boxGeometry args={[6.2, 0.14, 2.6]} />
        <meshStandardMaterial color="#050b18" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Stage 1 & 4: Dynamic 3D Financial Candlesticks */}
      {candles.map((c, idx) => (
        <group key={c.x} position={[c.x, -0.65, 0]}>
          <mesh
            ref={(el) => {
              candleRefs.current[idx] = el;
            }}
            position={[0, 0.6, 0]}
          >
            <boxGeometry args={[0.24, c.h, 0.24]} />
            <meshStandardMaterial
              color={c.bull ? "#10b981" : "#ef4444"}
              emissive={c.bull ? "#10b981" : "#ef4444"}
              emissiveIntensity={0.55}
            />
          </mesh>
        </group>
      ))}

      {/* Stage 2 & 3: Order Matching Engine + WebSocket Broadcast */}
      {activeStage >= 1 && (
        <group position={[0.6, 0.15, 0]}>
          <mesh>
            <torusGeometry args={[0.55, 0.08, 16, 48]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.8} />
          </mesh>
          <DataParticles
            points={[
              [-2.0, 0.35, 0.2],
              [0.6, 0.15, 0],
              [2.2, 0.45, -0.2],
            ]}
            color="#38bdf8"
            count={14}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -0.75, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-sky-400/40 px-2 py-0.5 text-[9px] font-mono text-sky-200 whitespace-nowrap">
                WebSockets Matching + RBAC (99.9% Uptime)
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 5 & 6: Competitive Leaderboard & Connected Traders */}
      {activeStage >= 4 && (
        <group position={[2.25, -0.65, 0]}>
          {[
            { x: -0.45, h: 1.05, col: "#94a3b8" },
            { x: 0, h: 1.65, col: "#fbbf24" },
            { x: 0.45, h: 1.3, col: "#38bdf8" },
          ].map((rank, i) => (
            <mesh key={i} position={[rank.x, rank.h / 2, 0]}>
              <boxGeometry args={[0.32, rank.h, 0.32]} />
              <meshStandardMaterial color={rank.col} emissive={rank.col} emissiveIntensity={0.45} />
            </mesh>
          ))}
          {showLabels && (
            <Html position={[0, 1.95, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-emerald-400/50 bg-black/88 px-3 py-1.5 text-[10px] font-mono text-emerald-200 whitespace-nowrap">
                250+ Participants • 500+ Users • 1,200+ Trades
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
