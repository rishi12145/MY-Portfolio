"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SceneShell, type SceneEventSource } from "@/components/canvas/SceneShell";
import { useDevice } from "@/providers/DeviceProvider";

function NetworkGlobe({ reducedMotion }: { reducedMotion: boolean }) {
  const globeRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const atmosphereUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#8b5cf6") },
    }),
    []
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (globeRef.current) {
      globeRef.current.rotation.y += dt * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.18;
    }
  });

  const nodes: [number, number, number][] = [
    [1.15, 0.65, 0.65],
    [-0.95, 0.85, 0.72],
    [0.45, -1.05, 0.85],
    [-0.75, -0.55, -1.02],
    [0.9, 0.2, -1.08],
  ];

  return (
    <group ref={globeRef}>
      <mesh>
        <icosahedronGeometry args={[1.38, 3]} />
        <meshPhysicalMaterial
          color="#090c1a"
          metalness={0.92}
          roughness={0.16}
          clearcoat={1}
          iridescence={0.85}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.41, 2]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#3b82f6"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.44}
        />
      </mesh>

      {/* Atmospheric Purple Rim Halo (Ref 6) */}
      <mesh>
        <sphereGeometry args={[1.56, 48, 48]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          uniforms={atmosphereUniforms}
          vertexShader={`
            varying vec3 vNormal;
            varying vec3 vViewPos;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              vec4 mv = modelViewMatrix * vec4(position, 1.0);
              vViewPos = -mv.xyz;
              gl_Position = projectionMatrix * mv;
            }
          `}
          fragmentShader={`
            uniform vec3 uColor;
            varying vec3 vNormal;
            varying vec3 vViewPos;
            void main() {
              float f = pow(1.0 - max(0.0, dot(normalize(vViewPos), -vNormal)), 2.8);
              gl_FragColor = vec4(uColor * 1.4, f * 0.75);
            }
          `}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[1.86, 0.018, 16, 96]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#7c3aed"
          emissiveIntensity={0.85}
        />
      </mesh>

      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#38bdf8" : "#c084fc"}
            emissive={idx % 2 === 0 ? "#38bdf8" : "#8b5cf6"}
            emissiveIntensity={1.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ContactGlobeScene() {
  const device = useDevice();

  return (
    <SceneShell
      cost="section"
      label="Interactive 3D Cosmic Network Sphere"
      className="w-full h-full"
    >
      {(eventSource: SceneEventSource) => (
        <Canvas
          eventSource={eventSource}
          dpr={device.dpr}
          camera={{ position: [0, 0.2, 4.9], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 5, 5]} intensity={2.0} color="#f8fafc" />
          <pointLight position={[-4, -3, 3]} intensity={1.8} color="#3b82f6" />
          <pointLight position={[3, 3, -3]} intensity={1.8} color="#8b5cf6" />

          <NetworkGlobe reducedMotion={device.reducedMotion} />

          {!device.reducedMotion && (
            <Sparkles count={50} scale={[6, 5, 4]} size={1.1} speed={0.2} opacity={0.4} color="#c4b5fd" />
          )}

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={!device.reducedMotion}
            autoRotateSpeed={0.6}
          />
        </Canvas>
      )}
    </SceneShell>
  );
}
