"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { SceneShell, type SceneEventSource } from "@/components/canvas/SceneShell";
import { useDevice } from "@/providers/DeviceProvider";
import { useTheme } from "@/providers/ThemeProvider";

export type HeroVisualMode = "hybrid" | "particle-universe" | "liquid-chrome";

/**
 * Custom Fresnel rim-glow shader for the cosmic core halo & atmospheric shell.
 */
function AtmosphericHalo({
  radius,
  color,
  intensity = 1.1,
}: {
  radius: number;
  color: string;
  intensity?: number;
}) {
  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(color) },
      uIntensity: { value: intensity },
    }),
    [color, intensity]
  );

  return (
    <mesh>
      <sphereGeometry args={[radius, 48, 48]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vNormal;
          varying vec3 vViewPosition;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPosition = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          uniform vec3 uColor;
          uniform float uIntensity;
          varying vec3 vNormal;
          varying vec3 vViewPosition;
          void main() {
            vec3 viewDir = normalize(vViewPosition);
            float fresnel = pow(1.0 - max(0.0, dot(viewDir, -vNormal)), 3.2);
            gl_FragColor = vec4(uColor * uIntensity, fresnel * 0.65);
          }
        `}
      />
    </mesh>
  );
}

/**
 * Ref 1: Spherical Particle Universe with glowing core star and subtle floor dispersion.
 */
function ParticleSphere({
  count,
  radius,
  reducedMotion,
  isDark,
}: {
  count: number;
  radius: number;
  reducedMotion: boolean;
  isDark: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(isDark ? "#f8fafc" : "#1e3a8a"),
      new THREE.Color("#93c5fd"),
      new THREE.Color("#c4b5fd"),
      new THREE.Color("#67e8f9"),
    ];

    for (let i = 0; i < count; i++) {
      // Fibonacci-like distribution with organic radial dispersion
      const u = (i + 0.5) / count;
      const phi = Math.acos(1 - 2 * u);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const jitter = (Math.sin(i * 12.9898) * 0.5 + 0.5) * 0.34;
      const r = radius * (0.86 + jitter);

      // Slight vertical dispersion at the bottom pole (matching Ref 1)
      const sinPhi = Math.sin(phi);
      let x = r * sinPhi * Math.cos(theta);
      let y = r * Math.cos(phi);
      let z = r * sinPhi * Math.sin(theta);

      if (y < -radius * 0.72 && i % 4 === 0) {
        y -= 0.18 + jitter * 0.55;
        x *= 1.12;
        z *= 1.12;
      }

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count, radius, isDark]);

  useFrame((_, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.085;
    pointsRef.current.rotation.z += dt * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={isDark ? 0.88 : 0.72}
        sizeAttenuation
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

/**
 * Ref 2 & Ref 3: Glossy Obsidian Liquid-Chrome Iridescent Sculpture.
 */
function LiquidChromeSculpture({
  reducedMotion,
  isDark,
  scale = 1,
}: {
  reducedMotion: boolean;
  isDark: boolean;
  scale?: number;
}) {
  const knotRef = useRef<THREE.Mesh>(null);
  const haloRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (knotRef.current) {
      knotRef.current.rotation.y += dt * 0.22;
      knotRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.18;
    }
    if (haloRingRef.current) {
      haloRingRef.current.rotation.z -= dt * 0.16;
    }
  });

  return (
    <group scale={scale}>
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.92, 0.31, 220, 48, 2, 3]} />
        <meshPhysicalMaterial
          color={isDark ? "#05070e" : "#111827"}
          metalness={1.0}
          roughness={0.075}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          iridescence={1.0}
          iridescenceIOR={1.45}
          iridescenceThicknessRange={[180, 620]}
          envMapIntensity={2.3}
        />
      </mesh>

      {/* Thin glowing wireframe orbit */}
      <mesh ref={haloRingRef} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[1.68, 0.012, 16, 128]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#8b5cf6"
          emissiveIntensity={1.1}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

function CosmicHeroAssembly({
  mode,
  reducedMotion,
  isMobile,
  isDark,
  particleCount,
}: {
  mode: HeroVisualMode;
  reducedMotion: boolean;
  isMobile: boolean;
  isDark: boolean;
  particleCount: number;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const effectiveParticles = useMemo(() => {
    if (mode === "liquid-chrome") return Math.round(particleCount * 0.5);
    if (mode === "particle-universe") return isMobile ? 1200 : 2800;
    return isMobile ? 950 : 2100;
  }, [mode, isMobile, particleCount]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scrollRatio =
      typeof window !== "undefined"
        ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2)
        : 0;

    const targetZ = (isMobile ? 7.6 : 6.1) + scrollRatio * 1.5;
    const targetY = (isMobile ? 0.25 : 0.08) - scrollRatio * 0.45;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, dt * 3.2);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, dt * 3.2);

    if (!rootRef.current) return;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      state.pointer.x * 0.42,
      dt * 3.2
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      -state.pointer.y * 0.28,
      dt * 3.2
    );
  });

  const sceneScale = isMobile ? 0.78 : 1.04;
  const offsetX = isMobile ? 0 : 0.15;

  return (
    <group ref={rootRef} position={[offsetX, 0, 0]} scale={sceneScale}>
      <Float
        speed={reducedMotion ? 0 : 1.3}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        {/* Glowing central core star */}
        <mesh>
          <sphereGeometry args={[mode === "particle-universe" ? 0.18 : 0.12, 24, 24]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <AtmosphericHalo
          radius={mode === "particle-universe" ? 2.48 : 2.35}
          color="#7c3aed"
          intensity={1.0}
        />

        {/* Particle Sphere Universe */}
        <ParticleSphere
          count={effectiveParticles}
          radius={mode === "liquid-chrome" ? 2.55 : 2.28}
          reducedMotion={reducedMotion}
          isDark={isDark}
        />

        {/* Iridescent Liquid Chrome Centerpiece */}
        {mode !== "particle-universe" && (
          <LiquidChromeSculpture
            reducedMotion={reducedMotion}
            isDark={isDark}
            scale={mode === "liquid-chrome" ? 1.15 : 0.88}
          />
        )}

        {/* Outer celestial wireframe equator */}
        <mesh rotation={[Math.PI / 2.25, -0.25, 0]}>
          <torusGeometry args={[2.58, 0.008, 12, 140]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={isDark ? 0.36 : 0.25}
          />
        </mesh>
      </Float>
    </group>
  );
}

function HeroCanvasContent({
  eventSource,
  mode,
}: {
  eventSource: SceneEventSource;
  mode: HeroVisualMode;
}) {
  const device = useDevice();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Canvas
      eventSource={eventSource}
      dpr={device.dpr}
      camera={{ position: [0, 0.1, device.isMobile ? 7.6 : 6.1], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={isDark ? 0.32 : 0.65} />
      {/* Blue, Violet, Cyan & Magenta studio rim lights matching Ref 2 */}
      <directionalLight position={[5, 5, 4]} intensity={2.4} color="#60a5fa" />
      <directionalLight position={[-5, -3, 3]} intensity={2.2} color="#a855f7" />
      <pointLight position={[0, 4, -3]} intensity={2.6} color="#22d3ee" />
      <pointLight position={[0, -3.5, 2]} intensity={1.8} color="#ec4899" />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#3b82f6"
          position={[5, 3, 2]}
          scale={[6, 2.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#8b5cf6"
          position={[-5, -2, 3]}
          scale={[6, 2.5, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#f8fafc"
          position={[0, 6, -3]}
          scale={5}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#06b6d4"
          position={[0, -5, 2]}
          scale={[8, 2, 1]}
        />
      </Environment>

      <CosmicHeroAssembly
        mode={mode}
        reducedMotion={device.reducedMotion}
        isMobile={device.isMobile}
        isDark={isDark}
        particleCount={device.particleCount}
      />
    </Canvas>
  );
}

export function HeroScene() {
  const [mode, setMode] = useState<HeroVisualMode>("hybrid");

  return (
    <div className="relative w-full h-full">
      <SceneShell
        cost="hero"
        label="Interactive Cosmic Particle Universe & Liquid Chrome Sculpture"
        className="w-full h-full"
      >
        {(eventSource) => <HeroCanvasContent eventSource={eventSource} mode={mode} />}
      </SceneShell>

      {/* Subtle 3D Visual Mode Switcher */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-black/55 backdrop-blur-md p-1">
        {(
          [
            { id: "hybrid", label: "Cosmic + Chrome" },
            { id: "particle-universe", label: "Particle Sphere" },
            { id: "liquid-chrome", label: "Liquid Chrome" },
          ] as { id: HeroVisualMode; label: string }[]
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setMode(opt.id)}
            className={`rounded-full px-2.5 py-1 text-[10px] font-mono transition-colors cursor-pointer ${
              mode === opt.id
                ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
