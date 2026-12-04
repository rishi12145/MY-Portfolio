"use client";

import { useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDevice } from "@/providers/DeviceProvider";
import { useTheme } from "@/providers/ThemeProvider";
import { StarField } from "./StarField";
import { ShootingStars } from "./ShootingStars";
import { FallingStars } from "./FallingStars";
import { Comets } from "./Comets";
import { Nebula } from "./Nebula";
import { CosmicParticles } from "./CosmicParticles";
import { SolarSystem } from "./SolarSystem";
import { ObserverSatellite } from "./ObserverSatellite";
import { useReadingTarget } from "@/hooks/useReadingTarget";

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const maxScroll =
      typeof document !== "undefined"
        ? Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
        : 1;
    const ratio = Math.min(scrollY / maxScroll, 1);

    const targetX = state.pointer.x * 0.35;
    const targetY = state.pointer.y * 0.25 - ratio * 0.6;
    const targetZ = 6 - ratio * 1.4;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, dt * 1.8);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, dt * 1.8);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, dt * 1.8);
    state.camera.lookAt(0, -ratio * 0.4, -12);
  });

  return null;
}

export function GlobalCosmicBackground() {
  const device = useDevice();
  const { theme, skyMode } = useTheme();
  const readingTarget = useReadingTarget();
  const [eventSource, setEventSource] = useState<HTMLElement | undefined>(undefined);

  useEffect(() => {
    setEventSource(document.documentElement);
  }, []);

  if (theme === "light") {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-br from-[#f4f7fb] via-[#eef3fb] to-[#e4ecf8]"
      />
    );
  }

  if (device.ready && (!device.webgl || device.saveData)) {
    const fallbackGrad =
      skyMode === "purple-pink"
        ? "radial-gradient(circle at 25% 25%, rgba(147,51,234,0.32), transparent 55%), radial-gradient(circle at 80% 70%, rgba(236,72,153,0.22), transparent 50%), #05020d"
        : skyMode === "aurora"
        ? "radial-gradient(circle at 30% 25%, rgba(16,185,129,0.28), transparent 55%), radial-gradient(circle at 75% 40%, rgba(6,182,212,0.22), transparent 55%), #020813"
        : "radial-gradient(circle at 70% 20%, rgba(59,130,246,0.16), transparent 55%), #020308";

    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none transition-all duration-700"
        style={{ background: fallbackGrad }}
      />
    );
  }

  const starCount = device.isMobile ? 1400 : 3400;
  const clusterCount = device.isMobile ? 280 : 720;
  const fallingCount = device.isMobile ? 16 : 34;

  const spotlightColor =
    skyMode === "purple-pink"
      ? "rgba(129, 140, 248, 0.11)"
      : skyMode === "aurora"
      ? "rgba(56, 189, 248, 0.11)"
      : "rgba(96, 165, 250, 0.10)";

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
      className="overflow-hidden"
    >
      <Canvas
        eventSource={eventSource}
        dpr={device.dpr}
        camera={{ position: [0, 0, 6], fov: 58, near: 0.1, far: 140 }}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <CameraRig reducedMotion={device.reducedMotion} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[6, 5, 4]} intensity={1.15} color="#e2e8f0" />

        <Nebula skyMode={skyMode} reducedMotion={device.reducedMotion} />
        <SolarSystem
          skyMode={skyMode}
          isMobile={device.isMobile}
          viewportBand={readingTarget.viewportBand}
          scrollProgress={readingTarget.scrollProgress}
          pageVisible={readingTarget.pageVisible}
          reducedMotion={device.reducedMotion}
        />
        <StarField count={starCount} skyMode={skyMode} reducedMotion={device.reducedMotion} />
        <CosmicParticles count={clusterCount} skyMode={skyMode} reducedMotion={device.reducedMotion} />
        <FallingStars count={fallingCount} skyMode={skyMode} reducedMotion={device.reducedMotion} />
        <ShootingStars skyMode={skyMode} reducedMotion={device.reducedMotion} />
        <Comets skyMode={skyMode} reducedMotion={device.reducedMotion} />
        <ObserverSatellite
          readingTarget={readingTarget}
          skyMode={skyMode}
          reducedMotion={device.reducedMotion}
        />
      </Canvas>

      {/* Soft atmospheric illumination cast onto the active reading zone behind content cards */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(${
            readingTarget.viewportBand === "mobile" ? "320px 260px" : "580px 380px"
          } at ${(readingTarget.targetNormX * 100).toFixed(1)}% ${(
            readingTarget.targetNormY * 100
          ).toFixed(1)}%, ${spotlightColor}, rgba(224, 242, 254, 0.035) 38%, transparent 72%)`,
          transition: device.reducedMotion
            ? "none"
            : "background 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}
