"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SceneShell, type SceneEventSource } from "@/components/canvas/SceneShell";
import { useDevice } from "@/providers/DeviceProvider";

function CrimsonCosmicPlanet({ reducedMotion }: { reducedMotion: boolean }) {
  const planetGroupRef = useRef<THREE.Group>(null);
  const beltRef = useRef<THREE.Group>(null);

  const asteroids = useMemo(() => {
    const items: { pos: [number, number, number]; size: number; rot: [number, number, number] }[] = [];
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const r = 1.95 + ((i * 7) % 5) * 0.14;
      const y = (((i * 13) % 7) - 3) * 0.08;
      items.push({
        pos: [Math.cos(angle) * r, y, Math.sin(angle) * r],
        size: 0.03 + ((i * 3) % 4) * 0.015,
        rot: [i * 0.4, i * 0.7, 0],
      });
    }
    return items;
  }, []);

  const rimUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#f97316") },
      uSecondary: { value: new THREE.Color("#ef4444") },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (planetGroupRef.current) {
      planetGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        planetGroupRef.current.rotation.y,
        state.pointer.x * 0.35 + (reducedMotion ? 0 : state.clock.elapsedTime * 0.15),
        dt * 3
      );
      planetGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        planetGroupRef.current.rotation.x,
        -state.pointer.y * 0.25,
        dt * 3
      );
    }
    if (beltRef.current && !reducedMotion) {
      beltRef.current.rotation.y -= dt * 0.24;
    }
  });

  return (
    <group ref={planetGroupRef}>
      <Float speed={reducedMotion ? 0 : 1.1} floatIntensity={reducedMotion ? 0 : 0.25}>
        {/* Textured-feel dark volcanic planet core */}
        <mesh>
          <sphereGeometry args={[1.18, 64, 64]} />
          <meshStandardMaterial
            color="#2b0909"
            emissive="#7f1d1d"
            emissiveIntensity={0.35}
            roughness={0.78}
            metalness={0.25}
          />
        </mesh>

        {/* Atmospheric Fresnel Crimson/Amber Rim Glow (Ref 5) */}
        <mesh>
          <sphereGeometry args={[1.29, 48, 48]} />
          <shaderMaterial
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            uniforms={rimUniforms}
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
              uniform vec3 uSecondary;
              varying vec3 vNormal;
              varying vec3 vViewPos;
              void main() {
                float f = pow(1.0 - max(0.0, dot(normalize(vViewPos), -vNormal)), 2.6);
                vec3 col = mix(uSecondary, uColor, f);
                gl_FragColor = vec4(col * 1.4, f * 0.85);
              }
            `}
          />
        </mesh>

        {/* Subtle orbital ring */}
        <mesh rotation={[Math.PI / 2.35, 0.25, 0]}>
          <torusGeometry args={[2.05, 0.008, 12, 120]} />
          <meshBasicMaterial color="#fb7185" transparent opacity={0.35} />
        </mesh>

        {/* Orbiting asteroid belt */}
        <group ref={beltRef} rotation={[0.25, 0, -0.22]}>
          {asteroids.map((a, idx) => (
            <mesh key={idx} position={a.pos} rotation={a.rot}>
              <dodecahedronGeometry args={[a.size, 0]} />
              <meshStandardMaterial
                color="#475569"
                roughness={0.85}
                metalness={0.35}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

export function AboutPrismScene() {
  const device = useDevice();

  return (
    <SceneShell
      cost="accent"
      label="Cosmic Crimson Planetoid & Asteroid Belt"
      className="w-full h-full"
      compactFallback
    >
      {(eventSource: SceneEventSource) => (
        <Canvas
          eventSource={eventSource}
          dpr={device.dpr}
          camera={{ position: [0, 0.2, 4.9], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.25} />
          <directionalLight position={[4, 3, 4]} intensity={2.2} color="#fb923c" />
          <pointLight position={[-4, -2, -2]} intensity={1.8} color="#dc2626" />
          <pointLight position={[0, 4, 2]} intensity={1.1} color="#8b5cf6" />

          <CrimsonCosmicPlanet reducedMotion={device.reducedMotion} />

          {!device.reducedMotion && (
            <Sparkles
              count={55}
              scale={[5.5, 4, 4]}
              size={1.2}
              speed={0.2}
              opacity={0.45}
              color="#fda4af"
            />
          )}
        </Canvas>
      )}
    </SceneShell>
  );
}
