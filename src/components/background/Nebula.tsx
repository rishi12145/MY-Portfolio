"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COSMIC_THEMES } from "./ThemeManager";
import type { SkyMode } from "@/providers/ThemeProvider";

export function Nebula({
  skyMode,
  reducedMotion,
}: {
  skyMode: SkyMode;
  reducedMotion: boolean;
}) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uBgDeep: { value: COSMIC_THEMES.night.bgDeep.clone() },
      uBgMid: { value: COSMIC_THEMES.night.bgMid.clone() },
      uNebulaA: { value: COSMIC_THEMES.night.nebulaA.clone() },
      uNebulaB: { value: COSMIC_THEMES.night.nebulaB.clone() },
      uNebulaC: { value: COSMIC_THEMES.night.nebulaC.clone() },
      uAuroraStrength: { value: 0 },
      uNebulaStrength: { value: 0.35 },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = COSMIC_THEMES[skyMode];

    uniforms.uBgDeep.value.lerp(target.bgDeep, dt * 2.2);
    uniforms.uBgMid.value.lerp(target.bgMid, dt * 2.2);
    uniforms.uNebulaA.value.lerp(target.nebulaA, dt * 2.2);
    uniforms.uNebulaB.value.lerp(target.nebulaB, dt * 2.2);
    uniforms.uNebulaC.value.lerp(target.nebulaC, dt * 2.2);
    uniforms.uAuroraStrength.value = THREE.MathUtils.lerp(
      uniforms.uAuroraStrength.value,
      target.auroraStrength,
      dt * 2.2
    );
    uniforms.uNebulaStrength.value = THREE.MathUtils.lerp(
      uniforms.uNebulaStrength.value,
      target.nebulaStrength,
      dt * 2.2
    );

    const scrollRatio =
      typeof window !== "undefined"
        ? Math.min(window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1), 1)
        : 0;
    uniforms.uScroll.value = THREE.MathUtils.lerp(uniforms.uScroll.value, scrollRatio, dt * 3);

    if (!reducedMotion) {
      uniforms.uTime.value += dt;
    }
  });

  return (
    <mesh frustumCulled={false} renderOrder={-100}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        depthTest={false}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = position.xy * 0.5 + 0.5;
            gl_Position = vec4(position.xy, 0.9999, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uScroll;
          uniform vec3 uBgDeep;
          uniform vec3 uBgMid;
          uniform vec3 uNebulaA;
          uniform vec3 uNebulaB;
          uniform vec3 uNebulaC;
          uniform float uAuroraStrength;
          uniform float uNebulaStrength;
          varying vec2 vUv;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }

          float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 4; i++) {
              v += a * noise(p);
              p *= 2.04;
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 uv = vUv;
            vec3 base = mix(uBgDeep, uBgMid, smoothstep(0.0, 1.0, uv.y * 0.85 + 0.1));

            float n1 = fbm(uv * 3.1 + vec2(uTime * 0.02, uScroll * 0.35));
            float n2 = fbm(uv * 4.7 - vec2(uTime * 0.015, uScroll * 0.2));

            vec3 neb = uNebulaA * smoothstep(0.32, 0.85, n1) * 0.45
                     + uNebulaB * smoothstep(0.38, 0.9, n2) * 0.38
                     + uNebulaC * pow(n1 * n2, 1.35) * 0.5;

            base += neb * uNebulaStrength;

            // Flowing Aurora ribbons across full viewport width
            if (uAuroraStrength > 0.01) {
              float ribbon1 = exp(-pow((uv.y - (0.68 + 0.11 * sin(uv.x * 4.0 + uTime * 0.45))) * 4.8, 2.0));
              float ribbon2 = exp(-pow((uv.y - (0.50 + 0.13 * cos(uv.x * 3.2 - uTime * 0.32))) * 4.2, 2.0));
              float shimmer = fbm(vec2(uv.x * 6.0 + uTime * 0.08, uv.y * 2.5));
              vec3 auroraCol = uNebulaA * ribbon1 * (0.55 + shimmer * 0.7)
                             + uNebulaB * ribbon2 * (0.45 + shimmer * 0.6);
              base += auroraCol * uAuroraStrength * 0.62;
            }

            gl_FragColor = vec4(base, 1.0);
          }
        `}
      />
    </mesh>
  );
}
