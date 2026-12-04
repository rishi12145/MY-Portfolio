"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Animated particle stream flowing along a 3D CatmullRomCurve3 path.
 */
export function DataParticles({
  points,
  color = "#22d3ee",
  count = 16,
  speed = 0.55,
  playing = true,
}: {
  points: [number, number, number][];
  color?: string;
  count?: number;
  speed?: number;
  playing?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);

  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))),
    [points]
  );

  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 36, 0.014, 8, false), [curve]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (playing) {
      progressRef.current += Math.min(delta, 0.05) * speed;
    }
    const base = progressRef.current;
    groupRef.current.children.forEach((child, idx) => {
      const u = (base + idx / count) % 1;
      const pt = curve.getPointAt(u);
      child.position.copy(pt);
    });
  });

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
      <group ref={groupRef}>
        {Array.from({ length: count }, (_, idx) => (
          <mesh key={idx}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
