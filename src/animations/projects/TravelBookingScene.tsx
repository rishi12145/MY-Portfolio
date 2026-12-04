"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { DataParticles } from "../shared/DataParticles";

const KEYFRAMES: CameraKeyframe[] = [
  { position: [-2.2, 2.8, 4.6], target: [-1.2, 0, 0] },   // 0: 3D City Map & Destinations
  { position: [-1.0, 2.2, 4.4], target: [-0.8, 0.3, 0] }, // 1: Search & Recommendations
  { position: [0.3, 1.8, 4.6], target: [0.3, 0, 0] },     // 2: Booking Request
  { position: [1.4, 1.7, 4.3], target: [1.3, 0, 0] },     // 3: Razorpay Sandbox Payment
  { position: [2.2, 1.9, 4.5], target: [2.1, 0.2, 0] },   // 4: E-Ticket & QR Generation
  { position: [0.2, 2.8, 5.6], target: [0.2, 0.5, 0] },   // 5: Maps, Weather & Email APIs
  { position: [0.2, 2.2, 6.6], target: [0.2, 0.2, 0] },   // 6: Confirmed Booking
];

export function TravelBookingScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const pinRefs = useRef<(THREE.Mesh | null)[]>([]);
  const planeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.elapsedTime;
    pinRefs.current.forEach((p, idx) => {
      if (!p) return;
      p.position.y = 0.45 + Math.sin(t * 2.5 + idx) * 0.08;
    });
    if (planeRef.current) {
      planeRef.current.position.x = -2.2 + ((t * 0.8) % 1.8);
      planeRef.current.position.y = 0.95 + Math.sin(t * 2) * 0.1;
    }
  });

  const blocks: [number, number, number][] = [
    [-2.1, 0.25, -0.6],
    [-1.4, 0.42, -0.5],
    [-0.8, 0.3, -0.7],
    [-2.0, 0.35, 0.45],
    [-1.2, 0.22, 0.55],
  ];

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 1: 3D City Map & Destination Pins */}
      <group position={[0, -0.45, 0]}>
        <mesh position={[-1.45, 0, 0]} receiveShadow>
          <boxGeometry args={[2.3, 0.12, 2.1]} />
          <meshStandardMaterial color="#0b1526" roughness={0.8} />
        </mesh>
        {blocks.map((pos, i) => (
          <mesh key={i} position={pos}>
            <boxGeometry args={[0.42, pos[1] * 1.4, 0.42]} />
            <meshStandardMaterial color="#1e293b" metalness={0.4} roughness={0.4} />
          </mesh>
        ))}
        {/* Destination Pins */}
        {[
          [-1.9, 0.45, -0.3],
          [-1.1, 0.45, 0.3],
        ].map((pos, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              pinRefs.current[idx] = el;
            }}
            position={pos as [number, number, number]}
          >
            <coneGeometry args={[0.12, 0.28, 12]} />
            <meshStandardMaterial color="#f43f5e" emissive="#fb7185" emissiveIntensity={0.85} />
          </mesh>
        ))}

        {/* Animated Travel Trajectory */}
        <mesh ref={planeRef} position={[-1.5, 0.95, 0]}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1} />
        </mesh>
      </group>

      {/* Stage 3 & 4: Backend Booking + Razorpay Sandbox Payment Terminal */}
      {activeStage >= 2 && (
        <group position={[0.65, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.95, 1.15, 0.14]} />
            <meshStandardMaterial
              color="#0b1326"
              emissive={activeStage >= 3 ? "#10b981" : "#6366f1"}
              emissiveIntensity={0.45}
            />
          </mesh>
          <DataParticles
            points={[
              [-1.1, 0, 0],
              [-0.2, 0.2, 0.1],
              [0.65, 0, 0],
            ]}
            color="#818cf8"
            count={10}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -0.9, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/80 border border-indigo-400/40 px-2 py-0.5 text-[9px] font-mono text-indigo-200 whitespace-nowrap">
                {activeStage >= 3 ? "Razorpay Sandbox Verified" : "Express + MongoDB API"}
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 5 & 7: E-Ticket & 3D QR Matrix Emitter */}
      {activeStage >= 4 && (
        <group position={[2.25, 0.15, 0]}>
          <mesh>
            <boxGeometry args={[1.05, 1.3, 0.08]} />
            <meshStandardMaterial color="#0f172a" emissive="#38bdf8" emissiveIntensity={0.35} />
          </mesh>
          {/* 3x3 3D QR Code Blocks */}
          {[-0.2, 0, 0.2].map((x) =>
            [-0.2, 0, 0.2].map((y) => (
              <mesh key={`${x}-${y}`} position={[x, y - 0.15, 0.07]}>
                <boxGeometry args={[0.13, 0.13, 0.04]} />
                <meshBasicMaterial color={(x + y) === 0 ? "#38bdf8" : "#f8fafc"} />
              </mesh>
            ))
          )}
          <DataParticles
            points={[
              [0.65, 0, 0],
              [1.45, 0.15, 0],
              [2.25, 0.15, 0],
            ]}
            color="#34d399"
            count={10}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -1.0, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-emerald-400/50 bg-black/88 px-3 py-1.5 text-[10px] font-mono text-emerald-200 whitespace-nowrap">
                2,500+ Bookings • 1,800+ E-Tickets
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 6: Google Maps, OpenWeather & Email API Satellites */}
      {activeStage >= 5 && (
        <group position={[0.4, 1.45, -0.3]}>
          {[
            { x: -1.1, label: "Maps API", col: "#ef4444" },
            { x: 0, label: "OpenWeather", col: "#fbbf24" },
            { x: 1.1, label: "Email API", col: "#38bdf8" },
          ].map((api) => (
            <group key={api.label} position={[api.x, 0, 0]}>
              <mesh>
                <sphereGeometry args={[0.18, 16, 16]} />
                <meshStandardMaterial color={api.col} emissive={api.col} emissiveIntensity={0.85} />
              </mesh>
              {showLabels && (
                <Html position={[0, 0.36, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
                  <div className="rounded bg-black/80 border border-white/15 px-2 py-0.5 text-[9px] font-mono text-slate-200 whitespace-nowrap">
                    {api.label}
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
