"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe, SceneRuntimeProps } from "../core/types";
import { CameraRig } from "../shared/CameraRig";
import { DataParticles } from "../shared/DataParticles";

const GENERIC_KEYFRAMES: CameraKeyframe[] = [
  { position: [-1.8, 2.0, 4.8], target: [-0.6, 0, 0] },
  { position: [0.4, 2.2, 5.2], target: [0.2, 0.1, 0] },
  { position: [1.8, 2.0, 4.8], target: [0.8, 0, 0] },
  { position: [0, 2.2, 6.0], target: [0, 0, 0] },
];

export function AirbnbScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const carouselRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!playing || !carouselRef.current) return;
    carouselRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.25;
  });

  return (
    <group>
      <CameraRig keyframes={GENERIC_KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Layered 3D Property Gallery Cards */}
      <group ref={carouselRef} position={[-0.6, 0.1, 0]}>
        {[-1.1, 0, 1.1].map((x, idx) => (
          <mesh key={x} position={[x, 0, idx === 1 ? 0.35 : -0.15]}>
            <boxGeometry args={[0.92, 1.25, 0.08]} />
            <meshStandardMaterial
              color="#1f1219"
              emissive={idx === 1 && activeStage >= 1 ? "#fb7185" : "#881337"}
              emissiveIntensity={idx === 1 && activeStage >= 1 ? 0.65 : 0.25}
            />
          </mesh>
        ))}
      </group>

      {/* Lightbox & Booking State */}
      {activeStage >= 2 && (
        <group position={[1.95, 0.15, 0]}>
          <mesh>
            <boxGeometry args={[1.1, 1.05, 0.1]} />
            <meshStandardMaterial color="#0f172a" emissive="#f43f5e" emissiveIntensity={0.45} />
          </mesh>
          <DataParticles
            points={[
              [0.5, 0.1, 0.3],
              [1.2, 0.2, 0.2],
              [1.95, 0.15, 0],
            ]}
            color="#fb7185"
            count={10}
            playing={playing}
          />
          {showLabels && (
            <Html position={[0, -0.9, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-rose-400/50 bg-black/88 px-3 py-1.5 text-[10px] font-mono text-rose-200 whitespace-nowrap">
                React 19 Lightbox + Calendar State (Vercel Live)
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}

export function VehicleRentalScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const vehicleRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!playing || !vehicleRef.current) return;
    vehicleRef.current.position.x = -1.8 + Math.sin(state.clock.elapsedTime * 0.9) * 0.25;
  });

  return (
    <group>
      <CameraRig keyframes={GENERIC_KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* 3D Stylized Fleet Vehicle Entity */}
      <group ref={vehicleRef} position={[-1.8, -0.2, 0]}>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[1.35, 0.42, 0.72]} />
          <meshStandardMaterial color="#065f46" emissive="#10b981" emissiveIntensity={0.35} metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh position={[0.05, 0.56, 0]}>
          <boxGeometry args={[0.75, 0.28, 0.62]} />
          <meshStandardMaterial color="#34d399" metalness={0.5} roughness={0.2} />
        </mesh>
      </group>

      {/* Java Domain API -> MongoDB Collections */}
      {activeStage >= 1 && (
        <group position={[0.3, 0, 0]}>
          <mesh>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.7} />
          </mesh>
          <DataParticles
            points={[
              [-1.0, 0.1, 0],
              [0.3, 0, 0],
              [1.9, 0, 0],
            ]}
            color="#34d399"
            count={12}
            playing={playing}
          />
        </group>
      )}

      {activeStage >= 2 && (
        <group position={[2.0, 0, 0]}>
          {[-0.36, 0, 0.36].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <cylinderGeometry args={[0.55, 0.55, 0.24, 24]} />
              <meshStandardMaterial color="#064e3b" emissive="#10b981" emissiveIntensity={0.5} />
            </mesh>
          ))}
          {showLabels && (
            <Html position={[0, -0.95, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-emerald-400/50 bg-black/88 px-3 py-1.5 text-[10px] font-mono text-emerald-200 whitespace-nowrap">
                Java API ↔ MongoDB (Vehicles • Clients • Rentals)
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}

export function ComputerVisionRepoScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const matRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!playing || !matRef.current) return;
    matRef.current.rotation.y += Math.min(delta, 0.05) * 0.45;
  });

  return (
    <group>
      <CameraRig keyframes={GENERIC_KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* 3D RGB Channel & NumPy Tensor Planes */}
      <group ref={matRef} position={[-0.7, 0, 0]}>
        {[
          { z: -0.45, color: "#ef4444" },
          { z: 0, color: "#22c55e" },
          { z: 0.45, color: "#3b82f6" },
        ].map((ch) => (
          <mesh key={ch.z} position={[0, 0, ch.z]}>
            <boxGeometry args={[1.45, 1.45, 0.06]} />
            <meshStandardMaterial color={ch.color} emissive={ch.color} emissiveIntensity={0.45} transparent opacity={0.7} />
          </mesh>
        ))}
      </group>

      {activeStage >= 1 && (
        <group position={[1.75, 0, 0]}>
          <DataParticles
            points={[
              [0, 0, 0],
              [0.9, 0.2, 0],
              [1.75, 0, 0],
            ]}
            color="#38bdf8"
            count={10}
            playing={playing}
          />
          <mesh>
            <boxGeometry args={[1.1, 1.1, 0.4]} />
            <meshStandardMaterial color="#0f172a" emissive="#22d3ee" emissiveIntensity={0.55} wireframe />
          </mesh>
          {showLabels && (
            <Html position={[0, -0.95, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-cyan-400/40 px-2.5 py-1 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
                NumPy Tensor &amp; Image Matrix Ops
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}

export function FewShotResearchScene({ activeStage, playing, showLabels }: SceneRuntimeProps) {
  const spaceRef = useRef<THREE.Group>(null);

  const clusters = useMemo(() => {
    const items: { pos: [number, number, number]; color: string }[] = [];
    const cols = ["#38bdf8", "#a855f7", "#10b981"];
    const centers: [number, number, number][] = [
      [-1.5, -0.35, 0.2],
      [0, 0.75, -0.2],
      [1.5, -0.35, 0.2],
    ];
    centers.forEach((c, ci) => {
      for (let i = 0; i < 6; i++) {
        items.push({
          pos: [c[0] + Math.cos(i * 1.1) * 0.38, c[1] + Math.sin(i * 1.1) * 0.38, c[2] + (i % 2) * 0.2],
          color: cols[ci] ?? "#38bdf8",
        });
      }
    });
    return { items, centers };
  }, []);

  useFrame((_, delta) => {
    if (!playing || !spaceRef.current) return;
    spaceRef.current.rotation.y += Math.min(delta, 0.05) * 0.28;
  });

  return (
    <group ref={spaceRef}>
      <CameraRig keyframes={GENERIC_KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Support Set Samples */}
      {clusters.items.map((p, i) => (
        <mesh key={i} position={p.pos}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.85} />
        </mesh>
      ))}

      {/* Prototype Centroids */}
      {activeStage >= 1 &&
        clusters.centers.map((c, idx) => (
          <mesh key={idx} position={c}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#ffffff" emissive="#a855f7" emissiveIntensity={1} />
          </mesh>
        ))}

      {/* Query Sample & Nearest Prototype Classification Line */}
      {activeStage >= 2 && (
        <>
          <mesh position={[0.2, 0.15, 0.35]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={1.2} />
          </mesh>
          <Line
            points={[new THREE.Vector3(0.2, 0.15, 0.35), new THREE.Vector3(0, 0.75, -0.2)]}
            color="#facc15"
            lineWidth={2}
          />
        </>
      )}

      {showLabels && (
        <Html position={[0, -1.2, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
          <div className="rounded-xl border border-violet-400/50 bg-black/88 px-3 py-1.5 text-[10px] font-mono text-violet-200 whitespace-nowrap">
            Support Embeddings → Prototypes → Metric Query Match
          </div>
        </Html>
      )}
    </group>
  );
}
