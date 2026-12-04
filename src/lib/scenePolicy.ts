export type PerformanceTier = "high" | "medium" | "low";

export interface DeviceSnapshot {
  ready: boolean;
  webgl: boolean;
  reducedMotion: boolean;
  saveData: boolean;
  isMobile: boolean;
  tier: PerformanceTier;
  dpr: [number, number];
  particleCount: number;
  force3D: boolean;
}

export type SceneCost = "hero" | "section" | "accent";

export type SceneMode = "pending" | "live" | "fallback";

export function resolveSceneMode(params: {
  snapshot: DeviceSnapshot;
  cost: SceneCost;
}): SceneMode {
  const { snapshot, cost } = params;
  if (!snapshot.ready) return "pending";
  if (!snapshot.webgl) return "fallback";
  if (snapshot.force3D) return "live";
  if (snapshot.saveData) return "fallback";
  if (snapshot.reducedMotion && cost !== "hero") return "fallback";
  if (snapshot.tier === "low" && cost === "accent") return "fallback";
  return "live";
}
