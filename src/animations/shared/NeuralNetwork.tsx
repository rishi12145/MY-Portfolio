"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Multi-layer 3D neural network with glowing nodes, weighted synaptic edges,
 * and forward-propagating activation pulses.
 */
export function NeuralNetwork({
  layers = [3, 5, 4, 2],
  position = [0, 0, 0],
  scale = 1,
  colorA = "#38bdf8",
  colorB = "#a855f7",
  pulseSpeed = 1.4,
  playing = true,
}: {
  layers?: number[];
  position?: [number, number, number];
  scale?: number;
  colorA?: string;
  colorB?: string;
  pulseSpeed?: number;
  playing?: boolean;
}) {
  const pulseGroupRef = useRef<THREE.Group>(null);

  const { nodes, edges } = useMemo(() => {
    const nodeList: { pos: THREE.Vector3; layerIdx: number }[] = [];
    const layerNodes: THREE.Vector3[][] = [];
    const spacingX = 1.15;
    const offsetX = ((layers.length - 1) * spacingX) / 2;

    layers.forEach((count, lIdx) => {
      const col: THREE.Vector3[] = [];
      const spacingY = 0.55;
      const offsetY = ((count - 1) * spacingY) / 2;
      for (let i = 0; i < count; i++) {
        const v = new THREE.Vector3(lIdx * spacingX - offsetX, i * spacingY - offsetY, 0);
        col.push(v);
        nodeList.push({ pos: v, layerIdx: lIdx });
      }
      layerNodes.push(col);
    });

    const edgeArr: number[] = [];
    for (let l = 0; l < layerNodes.length - 1; l++) {
      const curr = layerNodes[l] ?? [];
      const next = layerNodes[l + 1] ?? [];
      for (const a of curr) {
        for (const b of next) {
          edgeArr.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
    }

    return { nodes: nodeList, edges: new Float32Array(edgeArr) };
  }, [layers]);

  useFrame((state) => {
    if (!playing || !pulseGroupRef.current) return;
    const t = state.clock.elapsedTime * pulseSpeed;
    pulseGroupRef.current.children.forEach((child, idx) => {
      const span = (layers.length - 1) * 1.15;
      const u = (t + idx * 0.28) % 1;
      child.position.x = -span / 2 + u * span;
    });
  });

  return (
    <group position={position} scale={scale}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edges, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={colorA} transparent opacity={0.28} />
      </lineSegments>

      {nodes.map((n, idx) => (
        <mesh key={idx} position={n.pos}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial
            color={n.layerIdx === layers.length - 1 ? colorB : colorA}
            emissive={n.layerIdx === layers.length - 1 ? colorB : colorA}
            emissiveIntensity={0.75}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
      ))}

      <group ref={pulseGroupRef}>
        {[-0.4, 0, 0.4].map((y, i) => (
          <mesh key={i} position={[0, y, 0.05]}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
