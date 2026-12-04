"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SkyMode } from "@/providers/ThemeProvider";

interface SolarSystemProps {
  skyMode: SkyMode;
  isMobile: boolean;
  viewportBand: "desktop" | "tablet" | "mobile";
  scrollProgress: number;
  pageVisible: boolean;
  reducedMotion: boolean;
}

type PlanetKey =
  | "mercury"
  | "venus"
  | "earth"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune";

interface PlanetSpec {
  id: PlanetKey;
  ringGroup: 1 | 2;
  orbitRadius: number;
  radius: number;
  orbitSpeed: number;
  spinSpeed: number;
  initialAngle: number;
  axialTilt: number;
  roughness: number;
  metalness: number;
  hasSaturnRings?: boolean;
  hasUranusRing?: boolean;
  hasAtmosphere?: boolean;
}

// Ring 1 radius = 9.5 (inner rocky planets distributed ~90 deg apart)
// Ring 2 radius = 12.5 (outer gas/ice giants distributed ~90 deg apart)
const PLANET_SPECS: PlanetSpec[] = [
  // First orbital ring: Mercury, Venus, Earth, Mars
  {
    id: "mercury",
    ringGroup: 1,
    orbitRadius: 9.5,
    radius: 0.16,
    orbitSpeed: 0.052,
    spinSpeed: 0.28,
    initialAngle: 0.38,
    axialTilt: 0.04,
    roughness: 0.9,
    metalness: 0.12,
  },
  {
    id: "venus",
    ringGroup: 1,
    orbitRadius: 9.5,
    radius: 0.25,
    orbitSpeed: 0.039,
    spinSpeed: -0.18,
    initialAngle: 1.95,
    axialTilt: 0.06,
    roughness: 0.68,
    metalness: 0.06,
  },
  {
    id: "earth",
    ringGroup: 1,
    orbitRadius: 9.5,
    radius: 0.28,
    orbitSpeed: 0.029,
    spinSpeed: 0.52,
    initialAngle: 3.52,
    axialTilt: 0.41,
    roughness: 0.48,
    metalness: 0.12,
    hasAtmosphere: true,
  },
  {
    id: "mars",
    ringGroup: 1,
    orbitRadius: 9.5,
    radius: 0.21,
    orbitSpeed: 0.021,
    spinSpeed: 0.46,
    initialAngle: 5.09,
    axialTilt: 0.44,
    roughness: 0.86,
    metalness: 0.08,
  },
  // Second orbital ring: Jupiter, Saturn, Uranus, Neptune
  {
    id: "jupiter",
    ringGroup: 2,
    orbitRadius: 12.5,
    radius: 0.66,
    orbitSpeed: 0.017,
    spinSpeed: 0.72,
    initialAngle: 0.82,
    axialTilt: 0.06,
    roughness: 0.62,
    metalness: 0.05,
  },
  {
    id: "saturn",
    ringGroup: 2,
    orbitRadius: 12.5,
    radius: 0.54,
    orbitSpeed: 0.013,
    spinSpeed: 0.65,
    initialAngle: 2.39,
    axialTilt: 0.466,
    roughness: 0.64,
    metalness: 0.05,
    hasSaturnRings: true,
  },
  {
    id: "uranus",
    ringGroup: 2,
    orbitRadius: 12.5,
    radius: 0.43,
    orbitSpeed: 0.0095,
    spinSpeed: -0.42,
    initialAngle: 3.96,
    axialTilt: 1.25,
    roughness: 0.56,
    metalness: 0.08,
    hasUranusRing: true,
  },
  {
    id: "neptune",
    ringGroup: 2,
    orbitRadius: 12.5,
    radius: 0.41,
    orbitSpeed: 0.0065,
    spinSpeed: 0.48,
    initialAngle: 5.53,
    axialTilt: 0.49,
    roughness: 0.54,
    metalness: 0.08,
  },
];

function seededNoise(x: number, y: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function createSunTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, "#f97316");
    grad.addColorStop(0.5, "#fbbf24");
    grad.addColorStop(1, "#ea580c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    for (let i = 0; i < 160; i++) {
      const cx = seededNoise(i, 1) * 256;
      const cy = seededNoise(i, 2) * 128;
      const r = 4 + seededNoise(i, 3) * 14;
      const cell = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      const bright = i % 3 !== 0;
      cell.addColorStop(
        0,
        bright ? "rgba(255, 249, 196, 0.78)" : "rgba(220, 38, 38, 0.35)"
      );
      cell.addColorStop(1, "rgba(251, 146, 60, 0)");
      ctx.fillStyle = cell;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createPlanetTexture(key: PlanetKey): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const w = canvas.width;
    const h = canvas.height;

    if (key === "mercury") {
      ctx.fillStyle = "#8a929e";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 95; i++) {
        const x = seededNoise(i, 10) * w;
        const y = seededNoise(i, 11) * h;
        const r = 2 + seededNoise(i, 12) * 9;
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(71, 85, 105, 0.45)" : "rgba(203, 213, 225, 0.35)";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(226, 232, 240, 0.25)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    } else if (key === "venus") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#d97706");
      grad.addColorStop(0.3, "#fde047");
      grad.addColorStop(0.55, "#fef08a");
      grad.addColorStop(0.8, "#eab308");
      grad.addColorStop(1, "#b45309");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (let y = 8; y < h; y += 11) {
        ctx.fillStyle = "rgba(254, 249, 195, 0.26)";
        ctx.beginPath();
        ctx.ellipse(w * 0.5, y, w * 0.55, 4 + (y % 5), 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (key === "earth") {
      const sea = ctx.createLinearGradient(0, 0, 0, h);
      sea.addColorStop(0, "#0c4a6e");
      sea.addColorStop(0.5, "#1d4ed8");
      sea.addColorStop(1, "#0c4a6e");
      ctx.fillStyle = sea;
      ctx.fillRect(0, 0, w, h);

      const continents = [
        { x: 52, y: 46, rx: 22, ry: 18, rot: -0.2, col: "#16a34a" },
        { x: 76, y: 80, rx: 14, ry: 20, rot: 0.25, col: "#15803d" },
        { x: 142, y: 44, rx: 28, ry: 16, rot: 0.1, col: "#22c55e" },
        { x: 152, y: 74, rx: 16, ry: 22, rot: -0.1, col: "#ca8a04" },
        { x: 205, y: 52, rx: 26, ry: 18, rot: 0.15, col: "#16a34a" },
        { x: 218, y: 92, rx: 15, ry: 10, rot: -0.2, col: "#a16207" },
      ];
      for (const c of continents) {
        ctx.fillStyle = c.col;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, c.rx, c.ry, c.rot, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
      ctx.fillRect(0, 0, w, 9);
      ctx.fillRect(0, h - 9, w, 9);

      for (let i = 0; i < 36; i++) {
        const cx = seededNoise(i, 21) * w;
        const cy = 12 + seededNoise(i, 22) * (h - 24);
        ctx.fillStyle = "rgba(255, 255, 255, 0.36)";
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          12 + seededNoise(i, 23) * 20,
          3.5,
          0.1,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    } else if (key === "mars") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#fed7aa");
      grad.addColorStop(0.14, "#c2410c");
      grad.addColorStop(0.55, "#ea580c");
      grad.addColorStop(0.88, "#9a3412");
      grad.addColorStop(1, "#ffedd5");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 55; i++) {
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(124, 45, 18, 0.42)" : "rgba(251, 146, 60, 0.28)";
        ctx.beginPath();
        ctx.ellipse(
          seededNoise(i, 31) * w,
          10 + seededNoise(i, 32) * (h - 20),
          6 + seededNoise(i, 33) * 14,
          4 + seededNoise(i, 34) * 7,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    } else if (key === "jupiter") {
      ctx.fillStyle = "#e7c39c";
      ctx.fillRect(0, 0, w, h);
      const bands: [number, number, string][] = [
        [0, 14, "#9a6b48"],
        [14, 14, "#f5dec4"],
        [28, 12, "#c2683a"],
        [40, 14, "#fff0dc"],
        [54, 16, "#b45309"],
        [70, 14, "#f3d5b5"],
        [84, 16, "#9a3412"],
        [100, 14, "#edd2b4"],
        [114, 14, "#7c5841"],
      ];
      for (const [y, bh, col] of bands) {
        ctx.fillStyle = col;
        ctx.fillRect(0, y, w, bh);
      }
      ctx.fillStyle = "#c2410c";
      ctx.beginPath();
      ctx.ellipse(w * 0.62, h * 0.66, 22, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(254, 215, 170, 0.72)";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (key === "saturn") {
      ctx.fillStyle = "#f2d69b";
      ctx.fillRect(0, 0, w, h);
      const bands: [number, number, string][] = [
        [0, 18, "#b08d57"],
        [18, 18, "#f8e3b4"],
        [36, 16, "#d9b372"],
        [52, 22, "#fef3c7"],
        [74, 18, "#cfa463"],
        [92, 18, "#f6deb0"],
        [110, 18, "#a17d47"],
      ];
      for (const [y, bh, col] of bands) {
        ctx.fillStyle = col;
        ctx.fillRect(0, y, w, bh);
      }
    } else if (key === "uranus") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#cffafe");
      grad.addColorStop(0.35, "#67e8f9");
      grad.addColorStop(0.65, "#22d3ee");
      grad.addColorStop(1, "#a5f3fc");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (let y = 16; y < h; y += 22) {
        ctx.fillStyle = "rgba(236, 254, 255, 0.24)";
        ctx.fillRect(0, y, w, 6);
      }
    } else if (key === "neptune") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#1e3a8a");
      grad.addColorStop(0.4, "#2563eb");
      grad.addColorStop(0.7, "#1d4ed8");
      grad.addColorStop(1, "#172554");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = "rgba(147, 197, 253, 0.36)";
        ctx.beginPath();
        ctx.ellipse(
          seededNoise(i, 41) * w,
          18 + seededNoise(i, 42) * (h - 36),
          18 + seededNoise(i, 43) * 24,
          2.6,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createSaturnRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0.0, "rgba(180, 155, 115, 0.0)");
    grad.addColorStop(0.14, "rgba(205, 180, 138, 0.35)");
    grad.addColorStop(0.28, "rgba(247, 229, 189, 0.9)");
    grad.addColorStop(0.56, "rgba(235, 206, 155, 0.94)");
    grad.addColorStop(0.61, "rgba(25, 20, 16, 0.08)");
    grad.addColorStop(0.67, "rgba(25, 20, 16, 0.08)");
    grad.addColorStop(0.71, "rgba(229, 208, 171, 0.74)");
    grad.addColorStop(0.92, "rgba(202, 180, 146, 0.48)");
    grad.addColorStop(1.0, "rgba(202, 180, 146, 0.0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 16);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function getThemeAccents(skyMode: SkyMode) {
  if (skyMode === "purple-pink") {
    return {
      rimLight: "#e879f9",
      ring1Color: "#c4b5fd",
      ring2Color: "#f472b6",
      coronaTint: "#fbbf24",
    };
  }
  if (skyMode === "aurora") {
    return {
      rimLight: "#5eead4",
      ring1Color: "#99f6e4",
      ring2Color: "#38bdf8",
      coronaTint: "#fde047",
    };
  }
  return {
    rimLight: "#93c5fd",
    ring1Color: "#94a3b8",
    ring2Color: "#60a5fa",
    coronaTint: "#fbbf24",
  };
}

export function SolarSystem({
  skyMode,
  isMobile,
  viewportBand,
  scrollProgress,
  pageVisible,
  reducedMotion,
}: SolarSystemProps) {
  const ring1MeshRef = useRef<THREE.Mesh>(null);
  const ring2MeshRef = useRef<THREE.Mesh>(null);
  const sunGroupRef = useRef<THREE.Group>(null);
  const sunMeshRef = useRef<THREE.Mesh>(null);
  const planetCarrierRefs = useRef<(THREE.Group | null)[]>([]);
  const planetSpinRefs = useRef<(THREE.Mesh | null)[]>([]);
  const saturnRingRef = useRef<THREE.Mesh>(null);

  const simTimeRef = useRef(0);

  const textures = useMemo(() => {
    const sun = createSunTexture();
    const saturnRing = createSaturnRingTexture();
    const planets: Record<PlanetKey, THREE.CanvasTexture> = {
      mercury: createPlanetTexture("mercury"),
      venus: createPlanetTexture("venus"),
      earth: createPlanetTexture("earth"),
      mars: createPlanetTexture("mars"),
      jupiter: createPlanetTexture("jupiter"),
      saturn: createPlanetTexture("saturn"),
      uranus: createPlanetTexture("uranus"),
      neptune: createPlanetTexture("neptune"),
    };
    return { sun, saturnRing, planets };
  }, []);

  // Radial UVs on Saturn's rings matched to Saturn radius = 0.54 (inner 0.72 -> outer 1.28)
  const saturnRingGeo = useMemo(() => {
    const innerR = 0.72;
    const outerR = 1.28;
    const geo = new THREE.RingGeometry(innerR, outerR, 64, 1);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const v3 = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v3.fromBufferAttribute(pos, i);
      const r = Math.sqrt(v3.x * v3.x + v3.y * v3.y);
      const u = THREE.MathUtils.clamp((r - innerR) / (outerR - innerR), 0, 1);
      uv.setXY(i, u, 0.5);
    }
    return geo;
  }, []);

  const sunCoronaUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uInnerColor: { value: new THREE.Color("#fde047") },
      uOuterColor: { value: new THREE.Color("#f97316") },
    }),
    []
  );

  useEffect(() => {
    return () => {
      textures.sun.dispose();
      textures.saturnRing.dispose();
      Object.values(textures.planets).forEach((t) => t.dispose());
      saturnRingGeo.dispose();
    };
  }, [textures, saturnRingGeo]);

  const accents = useMemo(() => getThemeAccents(skyMode), [skyMode]);

  useFrame((_, delta) => {
    if (!pageVisible) return;

    const dt = Math.min(delta, 0.05);
    if (!reducedMotion) {
      simTimeRef.current += dt;
    }
    const t = simTimeRef.current;
    sunCoronaUniforms.uTime.value = t;

    if (!reducedMotion) {
      if (ring1MeshRef.current) ring1MeshRef.current.rotation.z += dt * 0.025;
      if (ring2MeshRef.current) ring2MeshRef.current.rotation.z -= dt * 0.018;
      if (sunMeshRef.current) sunMeshRef.current.rotation.y = t * 0.12;
    }

    // Subtle scroll depth sway for central Sun without leaving center of both large rings
    if (sunGroupRef.current) {
      sunGroupRef.current.position.y = THREE.MathUtils.lerp(
        sunGroupRef.current.position.y,
        -0.35 - scrollProgress * 0.25,
        dt * 3
      );
    }

    const planetScale =
      isMobile || viewportBand === "mobile"
        ? 0.7
        : viewportBand === "tablet"
          ? 0.85
          : 1.0;

    // Move each planet smoothly strictly along its assigned torus centerline (x = R cos a, y = R sin a, z = 0)
    for (let i = 0; i < PLANET_SPECS.length; i++) {
      const spec = PLANET_SPECS[i];
      const angle = spec.initialAngle + t * spec.orbitSpeed;

      const carrier = planetCarrierRefs.current[i];
      if (carrier) {
        carrier.position.x = Math.cos(angle) * spec.orbitRadius;
        carrier.position.y = Math.sin(angle) * spec.orbitRadius;
        carrier.position.z = 0;
        carrier.scale.setScalar(planetScale);
      }

      const body = planetSpinRefs.current[i];
      if (body && !reducedMotion) {
        body.rotation.y = t * spec.spinSpeed;
      }

      if (spec.hasSaturnRings && saturnRingRef.current && !reducedMotion) {
        saturnRingRef.current.rotation.z = t * 0.32;
      }
    }
  });

  const coronaVertexShader = `
    varying vec3 vNormalView;
    varying vec3 vViewDir;
    void main() {
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vNormalView = normalize(normalMatrix * normal);
      vViewDir = normalize(-mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const coronaFragmentShader = `
    uniform float uTime;
    uniform vec3 uInnerColor;
    uniform vec3 uOuterColor;
    varying vec3 vNormalView;
    varying vec3 vViewDir;
    void main() {
      float ndotv = clamp(dot(normalize(vNormalView), normalize(vViewDir)), 0.0, 1.0);
      float glow = pow(ndotv, 2.3);
      float pulse = 0.93 + 0.07 * sin(uTime * 1.6);
      vec3 col = mix(uOuterColor, uInnerColor, ndotv);
      gl_FragColor = vec4(col, glow * 0.44 * pulse);
    }
  `;

  const ring1Planets = PLANET_SPECS.map((spec, idx) => ({ spec, idx })).filter(
    ({ spec }) => spec.ringGroup === 1
  );
  const ring2Planets = PLANET_SPECS.map((spec, idx) => ({ spec, idx })).filter(
    ({ spec }) => spec.ringGroup === 2
  );

  const renderPlanet = (spec: PlanetSpec, idx: number) => {
    // Counteract each ring's X-inclination so planet poles stand upright and Saturn's rings open toward viewer
    const ringUprightX =
      spec.ringGroup === 1 ? -Math.PI / 2.3 + 0.14 : Math.PI / 2.5 + 0.22;

    return (
      <group
        key={spec.id}
        ref={(el) => {
          planetCarrierRefs.current[idx] = el;
        }}
        position={[
          Math.cos(spec.initialAngle) * spec.orbitRadius,
          Math.sin(spec.initialAngle) * spec.orbitRadius,
          0,
        ]}
      >
        {/* Keep planet upright relative to orbital ring inclination */}
        <group rotation={[ringUprightX, 0, spec.axialTilt]}>
        <mesh
          ref={(el) => {
            planetSpinRefs.current[idx] = el;
          }}
        >
          <sphereGeometry
            args={[spec.radius, spec.radius > 0.35 ? 32 : 24, spec.radius > 0.35 ? 32 : 24]}
          />
          <meshStandardMaterial
            map={textures.planets[spec.id]}
            roughness={spec.roughness}
            metalness={spec.metalness}
            emissive={
              spec.id === "earth"
                ? "#0f172a"
                : spec.id === "neptune"
                  ? "#172554"
                  : "#111827"
            }
            emissiveIntensity={0.28}
          />
        </mesh>

        {/* Subtle blue atmospheric limb around Earth */}
        {spec.hasAtmosphere && (
          <mesh>
            <sphereGeometry args={[spec.radius * 1.13, 24, 24]} />
            <meshBasicMaterial
              color="#60a5fa"
              transparent
              opacity={0.2}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.BackSide}
            />
          </mesh>
        )}

        {/* Saturn's translucent concentric 3D rings */}
        {spec.hasSaturnRings && (
          <mesh
            ref={saturnRingRef}
            geometry={saturnRingGeo}
            rotation={[-Math.PI * 0.5, 0, 0]}
          >
            <meshStandardMaterial
              map={textures.saturnRing}
              transparent
              opacity={0.94}
              side={THREE.DoubleSide}
              roughness={0.58}
              metalness={0.08}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Subtle icy ring sliver around Uranus */}
        {spec.hasUranusRing && (
          <mesh rotation={[-Math.PI * 0.5, 0, 0]}>
            <ringGeometry args={[0.56, 0.64, 42]} />
            <meshBasicMaterial
              color="#a5f3fc"
              transparent
              opacity={0.22}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        )}
      </group>
    </group>
    );
  };

  return (
    <group>
      {/* Central Luminous Sun positioned between the two elliptical rings */}
      <group ref={sunGroupRef} position={[0, -0.35, -15.8]}>
        <pointLight
          position={[0, 0, 0]}
          color="#fff4d6"
          intensity={26}
          distance={54}
          decay={0.55}
        />

        {/* Theme-compatible secondary fill light so dark hemispheres remain softly legible */}
        <pointLight
          position={[0, 5, 8]}
          color={accents.rimLight}
          intensity={3.5}
          distance={50}
          decay={0.8}
        />

        <mesh ref={sunMeshRef}>
          <sphereGeometry args={[isMobile ? 0.6 : 0.78, 32, 32]} />
          <meshStandardMaterial
            map={textures.sun}
            emissive="#f59e0b"
            emissiveMap={textures.sun}
            emissiveIntensity={1.6}
            roughness={0.4}
            metalness={0.0}
          />
        </mesh>

        {/* Soft animated corona */}
        <mesh>
          <sphereGeometry args={[isMobile ? 0.84 : 1.08, 32, 32]} />
          <shaderMaterial
            vertexShader={coronaVertexShader}
            fragmentShader={coronaFragmentShader}
            uniforms={sunCoronaUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[isMobile ? 1.15 : 1.48, 24, 24]} />
          <meshBasicMaterial
            color={accents.coronaTint}
            transparent
            opacity={0.085}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {/* First Existing Large Elliptical Orbital Ring: Mercury, Venus, Earth, Mars */}
      <group position={[0, 0, -14]} rotation={[Math.PI / 2.3, 0.22, 0]}>
        <mesh ref={ring1MeshRef}>
          <torusGeometry args={[9.5, 0.012, 8, 160]} />
          <meshBasicMaterial
            color={accents.ring1Color}
            transparent
            opacity={0.16}
          />
        </mesh>
        {ring1Planets.map(({ spec, idx }) => renderPlanet(spec, idx))}
      </group>

      {/* Second Existing Large Elliptical Orbital Ring: Jupiter, Saturn, Uranus, Neptune */}
      <group position={[0, -1, -18]} rotation={[-Math.PI / 2.5, -0.18, 0.2]}>
        <mesh ref={ring2MeshRef}>
          <torusGeometry args={[12.5, 0.01, 8, 160]} />
          <meshBasicMaterial
            color={accents.ring2Color}
            transparent
            opacity={0.12}
          />
        </mesh>
        {ring2Planets.map(({ spec, idx }) => renderPlanet(spec, idx))}
      </group>
    </group>
  );
}
