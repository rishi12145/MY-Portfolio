"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Procedural 3D Earth with procedural ocean/continent shading and Fresnel atmospheric rim.
 */
export function EarthModel({
  radius = 1.45,
  position = [0, 0, 0],
  rotationSpeed = 0.08,
  playing = true,
}: {
  radius?: number;
  position?: [number, number, number];
  rotationSpeed?: number;
  playing?: boolean;
}) {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  const earthUniforms = useMemo(
    () => ({
      uSunDir: { value: new THREE.Vector3(0.7, 0.45, 0.55).normalize() },
    }),
    []
  );

  const atmosphereUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#38bdf8") },
    }),
    []
  );

  useFrame((_, delta) => {
    if (!playing) return;
    const dt = Math.min(delta, 0.05);
    if (earthRef.current) earthRef.current.rotation.y += dt * rotationSpeed;
    if (cloudsRef.current) cloudsRef.current.rotation.y += dt * (rotationSpeed * 1.35);
  });

  return (
    <group position={position}>
      <mesh ref={earthRef} castShadow receiveShadow>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial
          uniforms={earthUniforms}
          vertexShader={`
            varying vec3 vNormal;
            varying vec3 vLocalPos;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              vLocalPos = position;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform vec3 uSunDir;
            varying vec3 vNormal;
            varying vec3 vLocalPos;

            float hash(vec3 p) {
              p = fract(p * 0.3183099 + 0.1);
              p *= 17.0;
              return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
            }

            float noise(vec3 x) {
              vec3 i = floor(x);
              vec3 f = fract(x);
              f = f * f * (3.0 - 2.0 * f);
              return mix(
                mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                    mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                    mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
                f.z
              );
            }

            float fbm(vec3 p) {
              float v = 0.0;
              float a = 0.5;
              for (int i = 0; i < 4; i++) {
                v += a * noise(p);
                p *= 2.1;
                a *= 0.5;
              }
              return v;
            }

            void main() {
              vec3 p = normalize(vLocalPos) * 2.6;
              float continent = fbm(p);
              float detail = fbm(p * 3.0);

              vec3 deepOcean = vec3(0.03, 0.10, 0.24);
              vec3 shallowSea = vec3(0.06, 0.28, 0.48);
              vec3 landGreen = vec3(0.10, 0.32, 0.20);
              vec3 mountain = vec3(0.36, 0.32, 0.28);
              vec3 iceCap = vec3(0.86, 0.92, 0.98);

              float landMask = smoothstep(0.49, 0.56, continent);
              vec3 oceanCol = mix(deepOcean, shallowSea, smoothstep(0.35, 0.5, continent));
              vec3 landCol = mix(landGreen, mountain, smoothstep(0.55, 0.78, detail));
              vec3 surf = mix(oceanCol, landCol, landMask);

              float polar = smoothstep(0.74, 0.92, abs(normalize(vLocalPos).y));
              surf = mix(surf, iceCap, polar);

              float ndl = max(0.08, dot(normalize(vNormal), uSunDir));
              gl_FragColor = vec4(surf * (0.28 + ndl * 0.95), 1.0);
            }
          `}
        />
      </mesh>

      {/* Subtle translucent cloud shell */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[radius * 1.022, 48, 48]} />
        <meshStandardMaterial
          color="#e2e8f0"
          transparent
          opacity={0.09}
          roughness={0.9}
          depthWrite={false}
        />
      </mesh>

      {/* Atmospheric Fresnel Halo */}
      <mesh>
        <sphereGeometry args={[radius * 1.11, 48, 48]} />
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
              gl_FragColor = vec4(uColor * 1.3, f * 0.72);
            }
          `}
        />
      </mesh>
    </group>
  );
}
