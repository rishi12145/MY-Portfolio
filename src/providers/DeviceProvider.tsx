"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { DeviceSnapshot, PerformanceTier } from "@/lib/scenePolicy";

interface DeviceContextValue extends DeviceSnapshot {
  enable3D: () => void;
}

const DEFAULT_SNAPSHOT: DeviceSnapshot = {
  ready: false,
  webgl: true,
  reducedMotion: false,
  saveData: false,
  isMobile: false,
  tier: "high",
  dpr: [1, 1.75],
  particleCount: 220,
  force3D: false,
};

const DeviceContext = createContext<DeviceContextValue>({
  ...DEFAULT_SNAPSHOT,
  enable3D: () => {},
});

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<DeviceSnapshot>(DEFAULT_SNAPSHOT);

  useEffect(() => {
    const mediaMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mediaMobile = window.matchMedia("(max-width: 768px)");

    const update = () => {
      const webgl = detectWebGL();
      const reducedMotion = mediaMotion.matches;
      const isMobile = mediaMobile.matches;
      const nav = navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
        deviceMemory?: number;
      };
      const saveData = Boolean(nav.connection?.saveData);
      const cores = navigator.hardwareConcurrency ?? 8;
      const mem = nav.deviceMemory ?? 8;

      let tier: PerformanceTier = "high";
      if (isMobile || cores <= 4 || mem <= 4) {
        tier = cores <= 2 || mem <= 2 ? "low" : "medium";
      }

      const dpr: [number, number] =
        tier === "high" ? [1, 1.75] : tier === "medium" ? [1, 1.35] : [1, 1];

      const particleCount = isMobile ? 75 : tier === "high" ? 240 : 140;

      setSnapshot((prev) => ({
        ...prev,
        ready: true,
        webgl,
        reducedMotion,
        saveData,
        isMobile,
        tier,
        dpr,
        particleCount,
      }));
    };

    update();
    mediaMotion.addEventListener("change", update);
    mediaMobile.addEventListener("change", update);
    return () => {
      mediaMotion.removeEventListener("change", update);
      mediaMobile.removeEventListener("change", update);
    };
  }, []);

  const enable3D = useCallback(() => {
    setSnapshot((prev) => ({ ...prev, force3D: true }));
  }, []);

  return (
    <DeviceContext.Provider value={{ ...snapshot, enable3D }}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  return useContext(DeviceContext);
}
