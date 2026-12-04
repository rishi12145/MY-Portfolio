"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import type { CameraKeyframe } from "../core/types";

const tempPos = new THREE.Vector3();
const tempTarget = new THREE.Vector3();

/**
 * Smoothly animates the camera through stage keyframes while playing,
 * while yielding seamlessly whenever the user drags or zooms OrbitControls.
 */
export function CameraRig({
  keyframes,
  activeStage,
  playing,
}: {
  keyframes: CameraKeyframe[];
  activeStage: number;
  playing: boolean;
}) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const userInteractingRef = useRef(false);
  const { camera } = useThree();

  useEffect(() => {
    const first = keyframes[0];
    if (!first) return;
    camera.position.set(...first.position);
    if (controlsRef.current) {
      controlsRef.current.target.set(...first.target);
      controlsRef.current.update();
    }
  }, [camera, keyframes]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls || userInteractingRef.current || !playing) return;

    const kf = keyframes[Math.min(activeStage, keyframes.length - 1)] ?? keyframes[0];
    if (!kf) return;

    const dt = Math.min(delta, 0.05);
    tempPos.set(...kf.position);
    tempTarget.set(...kf.target);

    camera.position.lerp(tempPos, dt * 2.4);
    controls.target.lerp(tempTarget, dt * 2.8);
    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={2.8}
      maxDistance={13}
      onStart={() => {
        userInteractingRef.current = true;
      }}
      onEnd={() => {
        userInteractingRef.current = false;
      }}
    />
  );
}
