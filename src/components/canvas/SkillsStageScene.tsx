"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SceneShell, type SceneEventSource } from "@/components/canvas/SceneShell";
import { useDevice } from "@/providers/DeviceProvider";
import type { SkillGroup } from "@/data/types";

function GeometryShape({ type }: { type: SkillGroup["geometry"] }) {
  switch (type) {
    case "octahedron":
      return <octahedronGeometry args={[0.52, 0]} />;
    case "icosahedron":
      return <icosahedronGeometry args={[0.5, 0]} />;
    case "torusKnot":
      return <torusKnotGeometry args={[0.32, 0.11, 72, 16]} />;
    case "dodecahedron":
      return <dodecahedronGeometry args={[0.48, 0]} />;
    case "box":
      return <boxGeometry args={[0.66, 0.66, 0.66]} />;
    case "cone":
      return <coneGeometry args={[0.46, 0.8, 6]} />;
    case "torus":
      return <torusGeometry args={[0.4, 0.14, 16, 48]} />;
    case "cylinder":
    default:
      return <cylinderGeometry args={[0.38, 0.38, 0.72, 8]} />;
  }
}

function SkillNode({
  group,
  position,
  selected,
  reducedMotion,
  onSelect,
}: {
  group: SkillGroup;
  position: [number, number, number];
  selected: boolean;
  reducedMotion: boolean;
  onSelect: (id: string) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);
    const targetScale = selected ? 1.32 : 0.92;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      dt * 6
    );
    if (!reducedMotion) {
      meshRef.current.rotation.y += dt * (selected ? 0.9 : 0.35);
      meshRef.current.rotation.x += dt * (selected ? 0.35 : 0.15);
    }
  });

  return (
    <group position={position}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        floatIntensity={reducedMotion ? 0 : 0.28}
      >
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(group.id);
          }}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
        >
          <GeometryShape type={group.geometry} />
          <meshPhysicalMaterial
            color={selected ? group.accentColor : "#090d1a"}
            emissive={group.accentColor}
            emissiveIntensity={selected ? 0.52 : 0.14}
            metalness={0.96}
            roughness={0.1}
            clearcoat={1}
            iridescence={1}
            iridescenceIOR={1.38}
          />
        </mesh>
        <Html
          position={[0, -0.82, 0]}
          center
          distanceFactor={8}
          style={{ pointerEvents: "none" }}
        >
          <div
            className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-mono tracking-wide border transition-colors ${
              selected
                ? "bg-blue-500/25 border-blue-400/70 text-white"
                : "bg-slate-950/75 border-slate-700/60 text-slate-300"
            }`}
          >
            {group.category}
          </div>
        </Html>
      </Float>
    </group>
  );
}

export function SkillsStageScene({
  groups,
  activeId,
  onSelect,
}: {
  groups: SkillGroup[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const device = useDevice();

  const positions = useMemo<[number, number, number][]>(() => {
    const cols = device.isMobile ? 2 : 4;
    const spacingX = device.isMobile ? 2.1 : 2.25;
    const spacingY = device.isMobile ? 1.8 : 1.85;
    return groups.map((_, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const totalRows = Math.ceil(groups.length / cols);
      const x = (col - (cols - 1) / 2) * spacingX;
      const y = ((totalRows - 1) / 2 - row) * spacingY;
      return [x, y, 0];
    });
  }, [groups, device.isMobile]);

  return (
    <SceneShell
      cost="section"
      label="Interactive Iridescent 3D Technology Badges"
      className="w-full h-full"
    >
      {(eventSource: SceneEventSource) => (
        <Canvas
          eventSource={eventSource}
          dpr={device.dpr}
          camera={{
            position: [0, 0, device.isMobile ? 8.2 : 6.4],
            fov: 44,
          }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 6, 6]} intensity={2.2} color="#60a5fa" />
          <pointLight position={[-5, -4, 4]} intensity={1.8} color="#8b5cf6" />
          <pointLight position={[5, 2, -4]} intensity={1.4} color="#22d3ee" />

          <Environment resolution={128}>
            <Lightformer form="rect" intensity={2.5} color="#3b82f6" position={[4, 3, 2]} scale={[5, 2, 1]} />
            <Lightformer form="rect" intensity={2.2} color="#a855f7" position={[-4, -2, 2]} scale={[5, 2, 1]} />
          </Environment>

          {groups.map((group, idx) => (
            <SkillNode
              key={group.id}
              group={group}
              position={positions[idx] ?? [0, 0, 0]}
              selected={group.id === activeId}
              reducedMotion={device.reducedMotion}
              onSelect={onSelect}
            />
          ))}

          {!device.reducedMotion && (
            <Sparkles count={45} scale={[9, 5, 3]} size={1.1} speed={0.2} opacity={0.35} color="#93c5fd" />
          )}
        </Canvas>
      )}
    </SceneShell>
  );
}
