"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { ErrorBoundary } from "@/components/state/ErrorBoundary";
import { CanvasFallback } from "@/components/state/CanvasFallback";
import { useDevice } from "@/providers/DeviceProvider";
import type { SceneRuntimeProps } from "./types";

function TimelineDriver({
  playing,
  speed,
  durationSec,
  onAdvance,
}: {
  playing: boolean;
  speed: number;
  durationSec: number;
  onAdvance: (dtNorm: number) => void;
}) {
  const accumRef = useRef(0);

  useFrame((_, delta) => {
    if (!playing) return;
    const dt = Math.min(delta, 0.05) * speed;
    accumRef.current += dt;
    onAdvance(dt / durationSec);
  });

  return null;
}

export function AnimationPlayer({
  label,
  playing,
  speed,
  durationSec,
  progress,
  activeStage,
  showLabels,
  onAdvance,
  renderScene,
}: {
  label: string;
  playing: boolean;
  speed: number;
  durationSec: number;
  progress: number;
  activeStage: number;
  showLabels: boolean;
  onAdvance: (dtNorm: number) => void;
  renderScene: (props: SceneRuntimeProps) => React.ReactNode;
}) {
  const device = useDevice();

  if (device.ready && !device.webgl) {
    return (
      <CanvasFallback
        title={label}
        subtitle="WebGL is unavailable on this browser. Use the stage controls below to step through the workflow."
      />
    );
  }

  return (
    <ErrorBoundary
      label={label}
      fallback={(reset) => <CanvasFallback title={label} onRetry={reset} />}
    >
      <Canvas
        shadows
        dpr={device.dpr}
        camera={{ position: [0, 2.0, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.42} />
        <directionalLight position={[6, 8, 5]} intensity={1.9} castShadow color="#f8fafc" />
        <pointLight position={[-5, 3, 4]} intensity={1.5} color="#3b82f6" />
        <pointLight position={[5, -2, -4]} intensity={1.4} color="#8b5cf6" />

        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2.2} color="#60a5fa" position={[4, 4, 2]} scale={[6, 2, 1]} />
          <Lightformer form="rect" intensity={1.8} color="#a855f7" position={[-4, -2, 3]} scale={[6, 2, 1]} />
        </Environment>

        <TimelineDriver
          playing={playing}
          speed={speed}
          durationSec={durationSec}
          onAdvance={onAdvance}
        />

        {renderScene({ progress, activeStage, playing, showLabels })}
      </Canvas>
    </ErrorBoundary>
  );
}
