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
  { position: [-3.2, 2.2, 5.4], target: [-2.8, 0.25, 0] },  // 0: Supervisor & Business Objective
  { position: [-1.8, 2.1, 4.9], target: [-1.5, 0.25, 0] },  // 1: 10-Source Catalog & Live Acquisition
  { position: [-0.4, 1.9, 5.1], target: [-0.2, 0.25, 0] },  // 2: Hybrid Qdrant + BM25 RRF RAG
  { position: [1.0, 2.2, 5.2], target: [0.95, 0.25, 0] },   // 3: Parallel Specialist ML Swarm
  { position: [2.2, 2.3, 5.1], target: [2.1, 0.35, 0] },    // 4: SHA-256 Verification & Loop
  { position: [3.3, 2.1, 5.0], target: [3.15, 0.35, 0] },   // 5: NetworkX Knowledge Graph & Strategy
  { position: [0.8, 2.7, 8.9], target: [0.65, 0.3, 0] },    // 6: Full Multi-Agent Pipeline & BI Dashboard
];

const SOURCE_POSITIONS: [number, number, number][] = [
  [-0.35, 0.65, -0.35],
  [0.0, 0.78, -0.1],
  [0.35, 0.65, 0.2],
  [-0.25, -0.45, 0.35],
  [0.25, -0.45, -0.35],
];

const KG_NODES: [number, number, number, string][] = [
  [0, 0.35, 0, "#10b981"],
  [0.52, 0.62, 0.18, "#38bdf8"],
  [-0.48, 0.58, -0.22, "#a855f7"],
  [0.44, -0.18, -0.3, "#fbbf24"],
  [-0.42, -0.22, 0.28, "#22d3ee"],
  [0.05, 0.82, -0.28, "#34d399"],
];

export function MarketMindScene({ activeStage, progress, playing, showLabels }: SceneRuntimeProps) {
  const supervisorRef = useRef<THREE.Group>(null);
  const qdrantRef = useRef<THREE.Mesh>(null);
  const verifyRingRef = useRef<THREE.Group>(null);
  const kgClusterRef = useRef<THREE.Group>(null);
  const loopMarkerRef = useRef<THREE.Mesh>(null);

  const kgEdges = useMemo(() => {
    const pairs: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 5], [2, 4], [1, 3],
    ];
    return pairs.map(([a, b]) => {
      const p1 = new THREE.Vector3(...KG_NODES[a].slice(0, 3) as [number, number, number]);
      const p2 = new THREE.Vector3(...KG_NODES[b].slice(0, 3) as [number, number, number]);
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      const len = p1.distanceTo(p2);
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3().subVectors(p2, p1).normalize()
      );
      return { mid: [mid.x, mid.y, mid.z] as [number, number, number], len, quat };
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (playing && supervisorRef.current) {
      supervisorRef.current.rotation.y += dt * 0.65;
    }
    if (qdrantRef.current) {
      const mat = qdrantRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = playing ? 0.45 + 0.3 * Math.sin(t * 2.4) : 0.55;
    }
    if (playing && verifyRingRef.current) {
      verifyRingRef.current.rotation.z -= dt * 0.55;
    }
    if (playing && kgClusterRef.current) {
      kgClusterRef.current.rotation.y += dt * 0.4;
    }
    if (playing && loopMarkerRef.current) {
      const phase = (t * 0.9) % Math.PI;
      loopMarkerRef.current.position.x = 2.0 - Math.cos(phase) * 0.65;
      loopMarkerRef.current.position.y = 1.05 + Math.sin(phase) * 0.35;
    }
  });

  return (
    <group>
      <CameraRig keyframes={KEYFRAMES} activeStage={activeStage} playing={playing} />

      {/* Stage 0: Business Objective Core & Supervisor Agent Rings */}
      <group position={[-2.9, 0.25, 0]}>
        <group ref={supervisorRef}>
          <mesh>
            <icosahedronGeometry args={[0.38, 1]} />
            <meshStandardMaterial
              color="#059669"
              emissive="#10b981"
              emissiveIntensity={0.75}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0.3, 0]}>
            <torusGeometry args={[0.62, 0.02, 10, 36]} />
            <meshBasicMaterial color="#34d399" transparent opacity={0.7} />
          </mesh>
          <mesh rotation={[-Math.PI / 3, -0.4, 0]}>
            <torusGeometry args={[0.78, 0.015, 10, 36]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.55} />
          </mesh>
        </group>

        {showLabels && (
          <Html position={[0, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
            <div className="rounded bg-black/85 border border-emerald-400/50 px-2.5 py-0.5 text-[9px] font-mono text-emerald-200 whitespace-nowrap">
              1. Supervisor Agent (Task Plan)
            </div>
          </Html>
        )}
      </group>

      {/* Stage 1: Multi-Source Discovery & Incremental Ingestion */}
      {activeStage >= 1 && (
        <group position={[-1.55, 0.25, 0]}>
          <DataParticles
            points={[
              [-2.5, 0.25, 0],
              [-1.55, 0.35, 0],
              [-0.25, 0.25, 0],
            ]}
            color="#34d399"
            count={10}
            playing={playing}
          />
          {SOURCE_POSITIONS.map((pos, idx) => {
            const active = Math.floor(progress * 15) % SOURCE_POSITIONS.length === idx;
            return (
              <mesh key={idx} position={pos}>
                <boxGeometry args={[0.2, 0.2, 0.2]} />
                <meshStandardMaterial
                  color={active ? "#22d3ee" : "#1e293b"}
                  emissive={active ? "#22d3ee" : "#10b981"}
                  emissiveIntensity={active ? 0.95 : 0.25}
                  metalness={0.65}
                />
              </mesh>
            );
          })}
          {showLabels && (
            <Html position={[0, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-cyan-400/45 px-2 py-0.5 text-[9px] font-mono text-cyan-200 whitespace-nowrap">
                2. 10 Sources + SHA-256 Sync
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 2: Hybrid Qdrant Vector Index + BM25 RRF Reranker */}
      {activeStage >= 2 && (
        <group position={[-0.2, 0.25, 0]}>
          <mesh ref={qdrantRef} position={[-0.18, 0.12, -0.15]}>
            <cylinderGeometry args={[0.26, 0.26, 0.85, 24]} />
            <meshStandardMaterial
              color="#0284c7"
              emissive="#38bdf8"
              emissiveIntensity={0.55}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
          {/* BM25 Sparse Score Columns */}
          {[0.18, 0.34, 0.5].map((x, idx) => (
            <mesh key={idx} position={[x, -0.1 + idx * 0.12, 0.18]}>
              <boxGeometry args={[0.1, 0.38 + idx * 0.18, 0.16]} />
              <meshStandardMaterial color="#312e81" emissive="#818cf8" emissiveIntensity={0.45} />
            </mesh>
          ))}
          {showLabels && (
            <Html position={[0.1, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-sky-400/45 px-2 py-0.5 text-[9px] font-mono text-sky-200 whitespace-nowrap">
                3. Qdrant + BM25 RRF Hybrid RAG
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 3: Parallel Specialist Swarm & Applied ML (DistilBERT + Entity F1) */}
      {activeStage >= 3 && (
        <group position={[1.05, 0.25, 0]}>
          <DataParticles
            points={[
              [0.05, 0.25, 0],
              [1.05, 0.5, 0],
              [2.1, 0.35, 0],
            ]}
            color="#a855f7"
            count={10}
            playing={playing}
          />
          <group position={[0, 0.45, -0.15]}>
            <NeuralNetwork
              layers={[3, 4, 2]}
              scale={0.38}
              colorA="#a855f7"
              colorB="#34d399"
              playing={playing}
            />
          </group>
          {/* 4 Specialist Cubes */}
          {[-0.45, -0.15, 0.15, 0.45].map((xOff, i) => (
            <mesh key={i} position={[xOff, -0.35, 0.2]}>
              <boxGeometry args={[0.18, 0.24, 0.18]} />
              <meshStandardMaterial
                color="#4c1d95"
                emissive={i % 2 === 0 ? "#c084fc" : "#34d399"}
                emissiveIntensity={0.55}
              />
            </mesh>
          ))}
          {showLabels && (
            <Html position={[0, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-violet-400/45 px-2 py-0.5 text-[9px] font-mono text-violet-200 whitespace-nowrap">
                4. 6 Specialists + DistilBERT (0.9492 F1)
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 4: SHA-256 Verification Gate + Conditional Deep-Research Feedback Loop */}
      {activeStage >= 4 && (
        <group>
          <group ref={verifyRingRef} position={[2.15, 0.35, 0]}>
            <mesh>
              <torusGeometry args={[0.48, 0.04, 12, 32]} />
              <meshStandardMaterial color="#10b981" emissive="#34d399" emissiveIntensity={0.8} />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.2, 0]} />
              <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.75} />
            </mesh>
          </group>

          {/* Conditional Replanning Feedback Pulse back toward Discovery/Specialists */}
          <mesh ref={loopMarkerRef} position={[1.7, 1.05, 0]}>
            <sphereGeometry args={[0.075, 12, 12]} />
            <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={1.1} />
          </mesh>
          <DataParticles
            points={[
              [2.15, 0.85, 0],
              [1.6, 1.28, 0],
              [1.05, 0.82, 0],
            ]}
            color="#fbbf24"
            count={6}
            playing={playing}
          />

          {showLabels && (
            <Html position={[2.15, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-amber-400/50 px-2 py-0.5 text-[9px] font-mono text-amber-200 whitespace-nowrap">
                5. SHA-256 Audit &amp; Conditional Loop
              </div>
            </Html>
          )}
        </group>
      )}

      {/* Stage 5 & 6: NetworkX Knowledge Graph Cluster + Strategy / SSE Dashboard Output */}
      {activeStage >= 5 && (
        <group position={[3.35, 0.35, 0]}>
          <DataParticles
            points={[
              [2.45, 0.35, 0],
              [3.15, 0.35, 0],
              [3.85, 0.35, 0],
            ]}
            color="#10b981"
            count={8}
            playing={playing}
          />
          <group ref={kgClusterRef}>
            {kgEdges.map((edge, idx) => (
              <mesh key={idx} position={edge.mid} quaternion={edge.quat}>
                <cylinderGeometry args={[0.014, 0.014, edge.len, 6]} />
                <meshBasicMaterial color="#34d399" transparent opacity={0.6} />
              </mesh>
            ))}
            {KG_NODES.map(([x, y, z, col], i) => (
              <mesh key={i} position={[x, y, z]}>
                <sphereGeometry args={[i === 0 ? 0.12 : 0.075, 14, 14]} />
                <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.85} />
              </mesh>
            ))}
          </group>

          {showLabels && (
            <Html position={[0, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded bg-black/85 border border-emerald-400/50 px-2 py-0.5 text-[9px] font-mono text-emerald-200 whitespace-nowrap">
                6. NetworkX KG (374 Nodes • 1,001 Edges)
              </div>
            </Html>
          )}

          {activeStage >= 6 && showLabels && (
            <Html position={[-1.4, 1.55, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
              <div className="rounded-xl border border-emerald-400/60 bg-black/90 px-3 py-1.5 text-center whitespace-nowrap">
                <div className="text-[10px] font-mono text-emerald-300">
                  6 Architectures • 1.0 Citation Acc • 94.92% Sentiment Macro F1
                </div>
                <div className="text-[8.5px] font-mono text-slate-300 mt-0.5">
                  FastAPI SSE • 16-View BI SPA • 935.6 MiB Peak Docker RAM (Illustrative 3D Flow)
                </div>
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
}
