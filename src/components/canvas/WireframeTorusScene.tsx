"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { SceneShell, type SceneEventSource } from "@/components/canvas/SceneShell";
import { useDevice } from "@/providers/DeviceProvider";

/**
 * Ref 8: Glowing Purple & Cyan Geodesic Wireframe Torus with Connected Nodes.
 */
function NeuralWireframeTorus({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo(() => {
    const geom = new THREE.TorusGeometry(1.35, 0.44, 16, 36);
    const posAttr = geom.attributes.position;
    const pts: number[] = [];
    for (let i = 0; i < posAttr.count; i += 2) {
      pts.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
    }
    geom.dispose();
    return new Float32Array(pts);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.4,
        dt * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.35 + 0.25,
        dt * 3
      );
      if (!reducedMotion) {
        groupRef.current.rotation.z += dt * 0.18;
      }
    }
    if (innerRef.current && !reducedMotion) {
      innerRef.current.rotation.y -= dt * 0.28;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={reducedMotion ? 0 : 1.2} floatIntensity={reducedMotion ? 0 : 0.25}>
        {/* Outer purple wireframe torus */}
        <mesh>
          <torusGeometry args={[1.35, 0.44, 18, 42]} />
          <meshBasicMaterial
            color="#8b5cf6"
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Secondary cyan counter-wireframe torus */}
        <mesh ref={innerRef} scale={0.96}>
          <torusGeometry args={[1.35, 0.42, 12, 28]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.38}
          />
        </mesh>

        {/* Luminous vertex nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.055}
            color="#67e8f9"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      </Float>
    </group>
  );
}

export function WireframeTorusScene() {
  const device = useDevice();

  return (
    <SceneShell
      cost="section"
      label="Glowing Purple and Cyan Wireframe Torus"
      className="w-full h-full"
    >
      {(eventSource: SceneEventSource) => (
        <Canvas
          eventSource={eventSource}
          dpr={device.dpr}
          camera={{ position: [0, 0, 4.6], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.4} />
          <NeuralWireframeTorus reducedMotion={device.reducedMotion} />
        </Canvas>
      )}
    </SceneShell>
  );
}
