"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ReadingTargetState } from "@/hooks/useReadingTarget";
import type { SkyMode } from "@/providers/ThemeProvider";

interface ObserverSatelliteProps {
  readingTarget: ReadingTargetState;
  skyMode: SkyMode;
  reducedMotion: boolean;
}

const DOWN_VEC = new THREE.Vector3(0, -1, 0);
const UP_VEC = new THREE.Vector3(0, 1, 0);

function createSolarCellTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Dark anodized substrate frame
    ctx.fillStyle = "#081226";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cols = 8;
    const rows = 4;
    const padX = 10;
    const padY = 10;
    const cellW = (canvas.width - padX * 2) / cols;
    const cellH = (canvas.height - padY * 2) / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = padX + c * cellW + 2.5;
        const y = padY + r * cellH + 2.5;
        const w = cellW - 5;
        const h = cellH - 5;

        // Monocrystalline silicon gradient
        const grad = ctx.createLinearGradient(x, y, x + w, y + h);
        grad.addColorStop(0, "#0b2454");
        grad.addColorStop(0.45, "#153d84");
        grad.addColorStop(1, "#0d2a5c");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, w, h);

        // Cut cell corners (classic aerospace wafer chamfers)
        ctx.fillStyle = "#1e293b";
        const chamfer = 4;
        ctx.fillRect(x, y, chamfer, chamfer);
        ctx.fillRect(x + w - chamfer, y, chamfer, chamfer);
        ctx.fillRect(x, y + h - chamfer, chamfer, chamfer);
        ctx.fillRect(x + w - chamfer, y + h - chamfer, chamfer, chamfer);

        // Fine silver micro-fingers
        ctx.strokeStyle = "rgba(186, 214, 255, 0.22)";
        ctx.lineWidth = 0.8;
        for (let k = 1; k <= 5; k++) {
          const fy = y + (h * k) / 6;
          ctx.beginPath();
          ctx.moveTo(x + 2, fy);
          ctx.lineTo(x + w - 2, fy);
          ctx.stroke();
        }

        // Dual vertical silver busbars per solar cell
        ctx.fillStyle = "rgba(219, 234, 254, 0.55)";
        ctx.fillRect(x + w * 0.28, y + 1, 1.8, h - 2);
        ctx.fillRect(x + w * 0.72, y + 1, 1.8, h - 2);

        // Subtle dielectric cell border
        ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, w, h);
      }
    }

    // Center structural crossbeam seam
    ctx.fillStyle = "#475569";
    ctx.fillRect(canvas.width * 0.5 - 3, 0, 6, canvas.height);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createKaptonFoilTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, "#b8861b");
    grad.addColorStop(0.35, "#e0aa3e");
    grad.addColorStop(0.7, "#c69022");
    grad.addColorStop(1, "#946812");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle quilted MLI thermal blanket seams + crinkle highlights
    ctx.strokeStyle = "rgba(84, 52, 8, 0.35)";
    ctx.lineWidth = 1.2;
    const step = 32;
    for (let i = -256; i < 512; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 256, 256);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(i, 256);
      ctx.lineTo(i + 256, 0);
      ctx.stroke();
    }

    for (let i = 0; i < 90; i++) {
      const rx = (i * 73) % 256;
      const ry = (i * 137) % 256;
      const rw = 8 + (i % 14);
      ctx.fillStyle =
        i % 2 === 0
          ? "rgba(255, 232, 163, 0.14)"
          : "rgba(68, 42, 4, 0.12)";
      ctx.fillRect(rx, ry, rw, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function getBeamPalette(skyMode: SkyMode) {
  if (skyMode === "aurora") {
    return {
      core: new THREE.Color("#bae6fd"),
      outer: new THREE.Color("#38bdf8"),
    };
  }
  if (skyMode === "purple-pink") {
    return {
      core: new THREE.Color("#e0e7ff"),
      outer: new THREE.Color("#818cf8"),
    };
  }
  return {
    core: new THREE.Color("#e0f2fe"),
    outer: new THREE.Color("#60a5fa"),
  };
}

export function ObserverSatellite({
  readingTarget,
  skyMode,
  reducedMotion,
}: ObserverSatelliteProps) {
  const rootRef = useRef<THREE.Group>(null);
  const satGroupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);
  const dishAssemblyRef = useRef<THREE.Group>(null);
  const gimbalRef = useRef<THREE.Group>(null);
  const emitterRef = useRef<THREE.Object3D>(null);
  const beamMeshRef = useRef<THREE.Mesh>(null);
  const beaconRef = useRef<THREE.Mesh>(null);

  const { camera } = useThree();

  const readingTargetRef = useRef(readingTarget);
  readingTargetRef.current = readingTarget;

  const smoothSatNdc = useRef(new THREE.Vector2(0.74, 0.44));
  const smoothTargetNdc = useRef(new THREE.Vector2(-0.16, 0.08));
  const initializedRef = useRef(false);

  // Reusable math temporaries (zero per-frame allocations)
  const tmpSatPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTargetPos = useMemo(() => new THREE.Vector3(), []);
  const tmpNdcPt = useMemo(() => new THREE.Vector3(), []);
  const tmpRayDir = useMemo(() => new THREE.Vector3(), []);
  const tmpEmitterWorld = useMemo(() => new THREE.Vector3(), []);
  const tmpDir = useMemo(() => new THREE.Vector3(), []);
  const tmpAimQuat = useMemo(() => new THREE.Quaternion(), []);
  const tmpRotMatrix = useMemo(() => new THREE.Matrix4(), []);
  const tmpLocalDir = useMemo(() => new THREE.Vector3(), []);

  // Textures & Geometries
  const solarTex = useMemo(() => createSolarCellTexture(), []);
  const kaptonTex = useMemo(() => createKaptonFoilTexture(), []);

  const dishGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 14; i++) {
      const r = (i / 14) * 0.25;
      const y = r * r * 1.45;
      pts.push(new THREE.Vector2(r, y));
    }
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  const beamGeo = useMemo(() => {
    const geo = new THREE.CylinderGeometry(0.036, 1.05, 1, 36, 1, true);
    geo.translate(0, -0.5, 0);
    return geo;
  }, []);

  const beamPalette = useMemo(() => getBeamPalette(skyMode), [skyMode]);

  const beamUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCoreColor: { value: beamPalette.core.clone() },
      uOuterColor: { value: beamPalette.outer.clone() },
      uIntensity: { value: 0.34 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    beamUniforms.uCoreColor.value.copy(beamPalette.core);
    beamUniforms.uOuterColor.value.copy(beamPalette.outer);
  }, [beamPalette, beamUniforms]);

  useEffect(() => {
    return () => {
      solarTex.dispose();
      kaptonTex.dispose();
      dishGeo.dispose();
      beamGeo.dispose();
    };
  }, [solarTex, kaptonTex, dishGeo, beamGeo]);

  useFrame((state, delta) => {
    const rt = readingTargetRef.current;
    if (!rt.pageVisible) return;

    const sat = satGroupRef.current;
    const beamMesh = beamMeshRef.current;
    if (!sat || !beamMesh) return;

    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    beamUniforms.uTime.value = reducedMotion ? 0 : t;

    // Target reading zone in NDC [-1..1]
    const desiredTargetNdcX = THREE.MathUtils.clamp(
      rt.targetNormX * 2 - 1,
      -0.62,
      0.34
    );
    const desiredTargetNdcY = THREE.MathUtils.clamp(
      1 - rt.targetNormY * 2,
      -0.65,
      0.65
    );

    // Responsive right / upper-right orbital corridor in NDC [-1..1]
    let desiredSatNdcX: number;
    let desiredSatNdcY: number;
    let satScale: number;
    let satRayDist: number;

    if (rt.viewportBand === "mobile") {
      desiredSatNdcX = 0.64;
      desiredSatNdcY = THREE.MathUtils.clamp(
        0.54 + desiredTargetNdcY * 0.24,
        0.24,
        0.7
      );
      satScale = 0.42;
      satRayDist = 4.9;
    } else if (rt.viewportBand === "tablet") {
      desiredSatNdcX = 0.72;
      desiredSatNdcY = THREE.MathUtils.clamp(
        0.34 + desiredTargetNdcY * 0.42 - rt.scrollProgress * 0.28,
        -0.25,
        0.64
      );
      satScale = 0.58;
      satRayDist = 4.7;
    } else {
      desiredSatNdcX =
        0.74 - Math.sin(rt.scrollProgress * Math.PI) * 0.04;
      desiredSatNdcY = THREE.MathUtils.clamp(
        0.42 - rt.scrollProgress * 0.56 + desiredTargetNdcY * 0.36,
        -0.38,
        0.62
      );
      satScale = 0.74;
      satRayDist = 4.55;
    }

    const floatX = reducedMotion ? 0 : Math.sin(t * 0.42) * 0.012;
    const floatY = reducedMotion ? 0 : Math.cos(t * 0.56) * 0.022;

    if (!initializedRef.current) {
      smoothSatNdc.current.set(desiredSatNdcX, desiredSatNdcY);
      smoothTargetNdc.current.set(desiredTargetNdcX, desiredTargetNdcY);
      initializedRef.current = true;
    } else {
      const satAlpha = 1 - Math.exp(-3.4 * clampedDelta);
      const tgtAlpha = 1 - Math.exp(-4.4 * clampedDelta);
      smoothSatNdc.current.x = THREE.MathUtils.lerp(
        smoothSatNdc.current.x,
        desiredSatNdcX + floatX,
        satAlpha
      );
      smoothSatNdc.current.y = THREE.MathUtils.lerp(
        smoothSatNdc.current.y,
        desiredSatNdcY + floatY,
        satAlpha
      );
      smoothTargetNdc.current.x = THREE.MathUtils.lerp(
        smoothTargetNdc.current.x,
        desiredTargetNdcX,
        tgtAlpha
      );
      smoothTargetNdc.current.y = THREE.MathUtils.lerp(
        smoothTargetNdc.current.y,
        desiredTargetNdcY,
        tgtAlpha
      );
    }

    // Project exact NDC screen points along camera rays so CameraRig parallax never misaligns satellite or beam
    tmpNdcPt
      .set(smoothSatNdc.current.x, smoothSatNdc.current.y, 0.5)
      .unproject(camera);
    tmpRayDir.copy(tmpNdcPt).sub(camera.position).normalize();
    tmpSatPos.copy(camera.position).addScaledVector(tmpRayDir, satRayDist);

    const targetRayDist = 7.4;
    tmpNdcPt
      .set(smoothTargetNdc.current.x, smoothTargetNdc.current.y, 0.5)
      .unproject(camera);
    tmpRayDir.copy(tmpNdcPt).sub(camera.position).normalize();
    tmpTargetPos.copy(camera.position).addScaledVector(tmpRayDir, targetRayDist);

    sat.position.copy(tmpSatPos);
    sat.scale.setScalar(satScale);

    // Smooth attitude orientation toward the active reading zone (-Z points toward tmpTargetPos)
    tmpRotMatrix.lookAt(tmpSatPos, tmpTargetPos, UP_VEC);
    tmpAimQuat.setFromRotationMatrix(tmpRotMatrix);
    sat.quaternion.slerp(tmpAimQuat, 1 - Math.exp(-4.2 * clampedDelta));

    // Subtle secondary body micro-motion (gentle roll & pitch stability feel)
    if (!reducedMotion) {
      sat.rotateZ(Math.sin(t * 0.38) * 0.055);
      sat.rotateY(Math.cos(t * 0.27) * 0.04);
    }

    // Subtle solar-panel wing sun-tracking articulation (angled slightly toward viewer so cells catch blue reflections)
    const panelTilt = reducedMotion
      ? 0.42
      : 0.42 + Math.sin(t * 0.31) * 0.14 + (rt.scrollProgress - 0.5) * 0.22;
    if (leftWingRef.current) leftWingRef.current.rotation.x = panelTilt;
    if (rightWingRef.current) rightWingRef.current.rotation.x = panelTilt;

    // Gentle telemetry dish scan offset
    if (dishAssemblyRef.current && !reducedMotion) {
      dishAssemblyRef.current.rotation.z = Math.sin(t * 0.45) * 0.08;
      dishAssemblyRef.current.rotation.x = 0.25 + Math.cos(t * 0.37) * 0.06;
    }

    // Gimbal optical payload slightly toward target inside spacecraft frame
    if (gimbalRef.current) {
      tmpLocalDir
        .copy(tmpTargetPos)
        .sub(tmpSatPos)
        .normalize();
      const pitchHint = THREE.MathUtils.clamp(tmpLocalDir.y * 0.08, -0.14, 0.14);
      gimbalRef.current.rotation.x = pitchHint;
    }

    // Subtle navigation strobe beacon pulse
    if (beaconRef.current) {
      const pulse = reducedMotion
        ? 0.65
        : 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.8), 3);
      const mat = beaconRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.7 + pulse * 1.6;
    }

    // Update volumetric observation beam from emitter world position -> target reading zone
    sat.updateMatrixWorld(true);
    if (emitterRef.current) {
      emitterRef.current.getWorldPosition(tmpEmitterWorld);
    } else {
      tmpEmitterWorld.copy(tmpSatPos);
    }

    tmpDir.copy(tmpTargetPos).sub(tmpEmitterWorld);
    const beamDist = Math.max(0.5, tmpDir.length());
    tmpDir.normalize();

    beamMesh.position.copy(tmpEmitterWorld);
    beamMesh.quaternion.setFromUnitVectors(DOWN_VEC, tmpDir);

    const spreadScale =
      rt.viewportBand === "mobile"
        ? 0.72
        : rt.viewportBand === "tablet"
          ? 0.94
          : 1.18;
    beamMesh.scale.set(spreadScale, beamDist, spreadScale);

    // Subtle beam intensity breathing
    beamUniforms.uIntensity.value = reducedMotion
      ? 0.24
      : 0.31 + Math.sin(t * 1.4) * 0.035;
  });

  // Materials for metallic, gold MLI Kapton, and solar blue reflections
  const titaniumMatProps = {
    color: "#cbd5e1",
    metalness: 0.9,
    roughness: 0.24,
  };

  const darkAlloyMatProps = {
    color: "#1e293b",
    metalness: 0.82,
    roughness: 0.36,
  };

  const beamVertexShader = `
    varying vec2 vUv;
    varying vec3 vNormalView;
    varying vec3 vViewDir;

    void main() {
      vUv = uv;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vNormalView = normalize(normalMatrix * normal);
      vViewDir = normalize(-mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const beamFragmentShader = `
    uniform float uTime;
    uniform vec3 uCoreColor;
    uniform vec3 uOuterColor;
    uniform float uIntensity;

    varying vec2 vUv;
    varying vec3 vNormalView;
    varying vec3 vViewDir;

    void main() {
      // Cylinder UV: 1.0 at emitter apex, 0.0 at illuminated target
      float distT = clamp(1.0 - vUv.y, 0.0, 1.0);

      // Soft view-dependent edge feathering so cone edges dissolve cleanly
      float fresnel = abs(dot(normalize(vNormalView), normalize(vViewDir)));
      float edgeSoftness = pow(fresnel, 1.75);

      // Smooth fade at emitter origin and gradual atmospheric/optical spread falloff
      float originFade = smoothstep(0.0, 0.06, distT);
      float distanceFalloff = pow(1.0 - distT, 1.5);

      // Subtle downward observation scan ripples
      float scanWave = 0.88 + 0.12 * sin(distT * 18.0 - uTime * 2.1);

      vec3 col = mix(uCoreColor, uOuterColor, smoothstep(0.05, 0.85, distT));
      float alpha = originFade * distanceFalloff * edgeSoftness * scanWave * uIntensity;

      gl_FragColor = vec4(col, alpha);
    }
  `;

  return (
    <group ref={rootRef}>
      {/* Dedicated localized illumination for crisp metallic, gold Kapton, and blue solar reflections */}
      <directionalLight
        position={[-4, 5, 6]}
        intensity={1.35}
        color="#e0f2fe"
      />
      <directionalLight
        position={[5, -2, 3]}
        intensity={0.75}
        color="#93c5fd"
      />

      {/* Realistic Earth-Observation Satellite (looks down -Z toward smoothTarget) */}
      <group ref={satGroupRef} position={[3.2, 1.15, 1.35]}>
        {/* Bus chassis rotated so forward optical instrument faces -Z (lookAt forward axis) */}
        {/* Core Octagonal Bus wrapped in quilted Gold Kapton MLI */}
        <mesh rotation={[Math.PI * 0.5, Math.PI / 8, 0]}>
          <cylinderGeometry args={[0.31, 0.34, 0.62, 8]} />
          <meshStandardMaterial
            map={kaptonTex}
            color="#f5c451"
            metalness={0.86}
            roughness={0.34}
          />
        </mesh>

        {/* Aft propulsion / structural machined titanium collar */}
        <mesh position={[0, 0, 0.33]} rotation={[Math.PI * 0.5, 0, 0]}>
          <cylinderGeometry args={[0.29, 0.25, 0.09, 16]} />
          <meshStandardMaterial {...titaniumMatProps} />
        </mesh>

        {/* Aft thruster nozzle */}
        <mesh position={[0, 0, 0.42]} rotation={[Math.PI * 0.5, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.14, 0.12, 20, 1, true]} />
          <meshStandardMaterial
            color="#475569"
            metalness={0.92}
            roughness={0.28}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Forward payload adapter titanium ring */}
        <mesh position={[0, 0, -0.32]} rotation={[Math.PI * 0.5, 0, 0]}>
          <cylinderGeometry args={[0.34, 0.32, 0.08, 16]} />
          <meshStandardMaterial {...titaniumMatProps} />
        </mesh>

        {/* Thermal radiator louver panels on upper and lower bus faces */}
        <mesh position={[0, 0.315, 0.02]}>
          <boxGeometry args={[0.26, 0.03, 0.44]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.75}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0, -0.315, 0.04]}>
          <boxGeometry args={[0.22, 0.025, 0.38]} />
          <meshStandardMaterial {...darkAlloyMatProps} />
        </mesh>

        {/* Star-tracker optical baffles (angled out from upper-forward deck) */}
        <group position={[-0.16, 0.28, -0.18]} rotation={[0.55, 0, 0.35]}>
          <mesh>
            <cylinderGeometry args={[0.04, 0.03, 0.14, 14]} />
            <meshStandardMaterial {...darkAlloyMatProps} />
          </mesh>
          <mesh position={[0, 0.072, 0]}>
            <cylinderGeometry args={[0.046, 0.04, 0.03, 14]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
        </group>

        {/* High-Gain Parabolic Communications Dish + Tripod Feed Horn */}
        <group
          ref={dishAssemblyRef}
          position={[0.19, 0.34, 0.08]}
          rotation={[0.25, -0.35, 0]}
        >
          {/* Gimbal pedestal mast */}
          <mesh position={[0, -0.08, 0]}>
            <cylinderGeometry args={[0.028, 0.034, 0.16, 12]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          {/* Parabolic reflector dish */}
          <mesh geometry={dishGeo}>
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.92}
              roughness={0.18}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Subtle blue-white reflection rim */}
          <mesh position={[0, 0.085, 0]} rotation={[Math.PI * 0.5, 0, 0]}>
            <torusGeometry args={[0.25, 0.01, 10, 32]} />
            <meshStandardMaterial
              color="#bae6fd"
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
          {/* Tripod feed horn struts + tip */}
          {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(ang) * 0.09, 0.13, Math.sin(ang) * 0.09]}
              rotation={[
                Math.sin(ang) * 0.52,
                0,
                -Math.cos(ang) * 0.52,
              ]}
            >
              <cylinderGeometry args={[0.006, 0.008, 0.22, 6]} />
              <meshStandardMaterial {...titaniumMatProps} />
            </mesh>
          ))}
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.018, 0.028, 0.05, 12]} />
            <meshStandardMaterial
              color="#d97706"
              metalness={0.88}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* Secondary S-Band Telemetry Helical Mast */}
        <group position={[-0.2, 0.3, 0.16]} rotation={[-0.2, 0, 0.25]}>
          <mesh position={[0, 0.11, 0]}>
            <cylinderGeometry args={[0.014, 0.018, 0.24, 10]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          <mesh ref={beaconRef} position={[0, 0.24, 0]}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshStandardMaterial
              color="#bae6fd"
              emissive="#60a5fa"
              emissiveIntensity={1.4}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Forward Nadir Earth-Observation Optical + SAR Sensor Payload (-Z facing target) */}
        <group ref={gimbalRef} position={[0, 0, -0.36]}>
          {/* Main optical telescope shroud */}
          <mesh position={[0, 0.02, -0.07]} rotation={[Math.PI * 0.5, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.2, 0.16, 20]} />
            <meshStandardMaterial {...darkAlloyMatProps} />
          </mesh>
          {/* Polished titanium optical bezel */}
          <mesh position={[0, 0.02, -0.15]} rotation={[Math.PI * 0.5, 0, 0]}>
            <torusGeometry args={[0.155, 0.018, 12, 24]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          {/* Coated sapphire optical lens + observation beam origin */}
          <mesh position={[0, 0.02, -0.145]} rotation={[Math.PI * 0.5, 0, 0]}>
            <cylinderGeometry args={[0.135, 0.135, 0.02, 24]} />
            <meshStandardMaterial
              color="#7dd3fc"
              emissive="#60a5fa"
              emissiveIntensity={1.1}
              metalness={0.65}
              roughness={0.08}
            />
          </mesh>
          <object3D ref={emitterRef} position={[0, 0.02, -0.16]} />

          {/* Side SAR / LIDAR auxiliary sensor pod */}
          <mesh position={[0.19, -0.11, -0.04]}>
            <boxGeometry args={[0.11, 0.11, 0.15]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          <mesh position={[0.19, -0.11, -0.12]}>
            <boxGeometry args={[0.075, 0.075, 0.02]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={0.85}
              metalness={0.8}
              roughness={0.15}
            />
          </mesh>
        </group>

        {/* Left Solar-Panel Wing (with yoke boom + 2 segmented PV panels showing individual solar cells) */}
        <group ref={leftWingRef} position={[-0.34, 0, 0]}>
          {/* Rotating drive actuator */}
          <mesh rotation={[0, 0, Math.PI * 0.5]}>
            <cylinderGeometry args={[0.055, 0.055, 0.12, 12]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          {/* Truss yoke arms */}
          <mesh position={[-0.14, 0.06, 0]} rotation={[0, 0, 1.32]}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          <mesh position={[-0.14, -0.06, 0]} rotation={[0, 0, -1.32]}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>

          {/* Inner Solar Panel Segment */}
          <group position={[-0.64, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.78, 0.48, 0.018]} />
              <meshStandardMaterial {...darkAlloyMatProps} />
            </mesh>
            {/* Front solar cells */}
            <mesh position={[0, 0, 0.011]}>
              <planeGeometry args={[0.75, 0.45]} />
              <meshStandardMaterial
                map={solarTex}
                metalness={0.55}
                roughness={0.2}
                emissive="#1d4ed8"
                emissiveIntensity={0.18}
              />
            </mesh>
            {/* Back solar cells (double-sided visual continuity when tilted) */}
            <mesh position={[0, 0, -0.011]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.75, 0.45]} />
              <meshStandardMaterial
                map={solarTex}
                metalness={0.55}
                roughness={0.22}
                emissive="#1e3a8a"
                emissiveIntensity={0.12}
              />
            </mesh>
          </group>

          {/* Deployment hinge brackets */}
          <mesh position={[-1.045, 0.14, 0]}>
            <boxGeometry args={[0.04, 0.04, 0.03]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          <mesh position={[-1.045, -0.14, 0]}>
            <boxGeometry args={[0.04, 0.04, 0.03]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>

          {/* Outer Solar Panel Segment */}
          <group position={[-1.45, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.78, 0.48, 0.018]} />
              <meshStandardMaterial {...darkAlloyMatProps} />
            </mesh>
            <mesh position={[0, 0, 0.011]}>
              <planeGeometry args={[0.75, 0.45]} />
              <meshStandardMaterial
                map={solarTex}
                metalness={0.55}
                roughness={0.2}
                emissive="#1d4ed8"
                emissiveIntensity={0.18}
              />
            </mesh>
            <mesh position={[0, 0, -0.011]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.75, 0.45]} />
              <meshStandardMaterial
                map={solarTex}
                metalness={0.55}
                roughness={0.22}
                emissive="#1e3a8a"
                emissiveIntensity={0.12}
              />
            </mesh>
          </group>
        </group>

        {/* Right Solar-Panel Wing */}
        <group ref={rightWingRef} position={[0.34, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI * 0.5]}>
            <cylinderGeometry args={[0.055, 0.055, 0.12, 12]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          <mesh position={[0.14, 0.06, 0]} rotation={[0, 0, -1.32]}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          <mesh position={[0.14, -0.06, 0]} rotation={[0, 0, 1.32]}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>

          {/* Inner Solar Panel Segment */}
          <group position={[0.64, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.78, 0.48, 0.018]} />
              <meshStandardMaterial {...darkAlloyMatProps} />
            </mesh>
            <mesh position={[0, 0, 0.011]}>
              <planeGeometry args={[0.75, 0.45]} />
              <meshStandardMaterial
                map={solarTex}
                metalness={0.55}
                roughness={0.2}
                emissive="#1d4ed8"
                emissiveIntensity={0.18}
              />
            </mesh>
            <mesh position={[0, 0, -0.011]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.75, 0.45]} />
              <meshStandardMaterial
                map={solarTex}
                metalness={0.55}
                roughness={0.22}
                emissive="#1e3a8a"
                emissiveIntensity={0.12}
              />
            </mesh>
          </group>

          {/* Deployment hinge brackets */}
          <mesh position={[1.045, 0.14, 0]}>
            <boxGeometry args={[0.04, 0.04, 0.03]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>
          <mesh position={[1.045, -0.14, 0]}>
            <boxGeometry args={[0.04, 0.04, 0.03]} />
            <meshStandardMaterial {...titaniumMatProps} />
          </mesh>

          {/* Outer Solar Panel Segment */}
          <group position={[1.45, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.78, 0.48, 0.018]} />
              <meshStandardMaterial {...darkAlloyMatProps} />
            </mesh>
            <mesh position={[0, 0, 0.011]}>
              <planeGeometry args={[0.75, 0.45]} />
              <meshStandardMaterial
                map={solarTex}
                metalness={0.55}
                roughness={0.2}
                emissive="#1d4ed8"
                emissiveIntensity={0.18}
              />
            </mesh>
            <mesh position={[0, 0, -0.011]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.75, 0.45]} />
              <meshStandardMaterial
                map={solarTex}
                metalness={0.55}
                roughness={0.22}
                emissive="#1e3a8a"
                emissiveIntensity={0.12}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Volumetric Observation Light Beam */}
      <mesh ref={beamMeshRef} geometry={beamGeo} renderOrder={2}>
        <shaderMaterial
          vertexShader={beamVertexShader}
          fragmentShader={beamFragmentShader}
          uniforms={beamUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
