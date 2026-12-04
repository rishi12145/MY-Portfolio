"use client";

import { useMemo } from "react";
import * as THREE from "three";

/**
 * Displaced 3D topographic mountain ridge with optional InSAR displacement
 * and highlighted landslide failure zone + heatmap.
 */
export function MountainTerrain({
  position = [0, 0, 0],
  scale = 1,
  displacement = 0,
  showHeatmap = false,
  heatmapOpacity = 0.72,
  showBoundary = false,
}: {
  position?: [number, number, number];
  scale?: number;
  displacement?: number;
  showHeatmap?: boolean;
  heatmapOpacity?: number;
  showBoundary?: boolean;
}) {
  const { solidGeo, scarGeo, boundaryPoints } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(4.8, 3.6, 56, 42);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const peakA = Math.exp(-((x + 0.6) ** 2 * 0.45 + (z + 0.2) ** 2 * 0.55)) * 1.55;
      const peakB = Math.exp(-((x - 1.1) ** 2 * 0.55 + (z - 0.5) ** 2 * 0.65)) * 1.15;
      const ridge = Math.sin(x * 1.7) * Math.cos(z * 1.4) * 0.18;
      const y = peakA + peakB + ridge - 0.35;
      pos.setY(i, y);

      const elev = THREE.MathUtils.clamp((y + 0.35) / 1.5, 0, 1);
      const c = new THREE.Color().setHSL(0.36 - elev * 0.25, 0.38, 0.14 + elev * 0.22);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    // Landslide slope patch geometry
    const scar = new THREE.PlaneGeometry(1.15, 1.45, 16, 16);
    scar.rotateX(-Math.PI / 2);

    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      pts.push(new THREE.Vector3(0.35 + Math.cos(a) * 0.56, 0.55, 0.1 + Math.sin(a) * 0.72));
    }

    return { solidGeo: geo, scarGeo: scar, boundaryPoints: pts };
  }, []);

  return (
    <group position={position} scale={scale}>
      <mesh geometry={solidGeo} receiveShadow castShadow>
        <meshStandardMaterial vertexColors roughness={0.85} metalness={0.12} />
      </mesh>
      <mesh geometry={solidGeo} position={[0, 0.008, 0]}>
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Localized Landslide Failure / Heatmap Zone */}
      {(showHeatmap || displacement > 0.01) && (
        <mesh
          geometry={scarGeo}
          position={[0.35, 0.42 - displacement * 0.18, 0.12 + displacement * 0.15]}
          rotation={[0.32, 0.2, -0.28]}
        >
          <meshStandardMaterial
            color={showHeatmap ? "#ef4444" : "#f59e0b"}
            emissive={showHeatmap ? "#f97316" : "#d97706"}
            emissiveIntensity={showHeatmap ? 1.1 : 0.45}
            transparent
            opacity={showHeatmap ? heatmapOpacity : 0.42}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Segmented Detection Boundary */}
      {showBoundary && (
        <line>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(boundaryPoints.flatMap((p) => [p.x, p.y, p.z])), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#22d3ee" />
        </line>
      )}
    </group>
  );
}
