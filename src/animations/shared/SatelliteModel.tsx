"use client";

import * as THREE from "three";

/**
 * Multi-part Earth-observation SAR satellite: gold-foil bus, articulated solar wings,
 * synthetic aperture radar dish, and toggleable radar observation beam.
 */
export function SatelliteModel({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  beamActive = false,
  beamLength = 2.6,
  beamOpacity = 0.24,
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  beamActive?: boolean;
  beamLength?: number;
  beamOpacity?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Gold thermal-foil main spacecraft bus */}
      <mesh castShadow>
        <boxGeometry args={[0.34, 0.26, 0.44]} />
        <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Titanium instrumentation collar */}
      <mesh position={[0, 0, 0.24]}>
        <cylinderGeometry args={[0.11, 0.14, 0.12, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Left & Right Articulated Solar Array Wings */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.62, 0, 0]}>
          <mesh position={[-side * 0.34, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.015, 0.015, 0.28, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[0.72, 0.025, 0.34]} />
            <meshPhysicalMaterial
              color="#1d4ed8"
              emissive="#1e40af"
              emissiveIntensity={0.35}
              metalness={0.65}
              roughness={0.16}
              clearcoat={1}
            />
          </mesh>
        </group>
      ))}

      {/* SAR Radar Antenna Panel & Dish */}
      <mesh position={[0, -0.18, 0.04]} rotation={[Math.PI / 4, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.05, 0.08, 20]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Sweeping Radar Observation Cone */}
      {beamActive && (
        <mesh position={[0, -beamLength * 0.52, 0.15]} rotation={[0, 0, 0]}>
          <coneGeometry args={[0.85, beamLength, 32, 1, true]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={beamOpacity}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}
