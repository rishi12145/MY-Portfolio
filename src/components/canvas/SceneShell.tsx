"use client";

import { type ReactNode, type RefObject, useState } from "react";
import { useInViewMount } from "@/hooks/useInViewMount";
import { type SceneCost, resolveSceneMode } from "@/lib/scenePolicy";
import { useDevice } from "@/providers/DeviceProvider";
import { CanvasFallback } from "@/components/state/CanvasFallback";
import { ErrorBoundary } from "@/components/state/ErrorBoundary";

export type SceneEventSource = RefObject<HTMLElement>;

interface SceneShellProps {
  cost: SceneCost;
  label: string;
  className?: string;
  compactFallback?: boolean;
  children: (eventSource: SceneEventSource) => ReactNode;
}

export function SceneShell({
  cost,
  label,
  className = "w-full h-full",
  compactFallback = false,
  children,
}: SceneShellProps) {
  const [ref, inView] = useInViewMount<HTMLDivElement>({ rootMargin: "320px" });
  const device = useDevice();
  const [attempt, setAttempt] = useState(0);

  const mode = resolveSceneMode({ snapshot: device, cost });
  const parked = mode === "live" && !inView;

  if (mode === "pending" || parked) {
    return (
      <div ref={ref} className={className} aria-label={label}>
        <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-500/5 via-transparent to-violet-500/5 border border-[var(--border-subtle)]/40" />
      </div>
    );
  }

  if (mode === "live") {
    return (
      <div ref={ref} className={className} aria-label={label}>
        <ErrorBoundary
          key={attempt}
          label={label}
          fallback={(reset) => (
            <CanvasFallback
              title={label}
              compact={compactFallback}
              onRetry={() => {
                reset();
                setAttempt((n) => n + 1);
              }}
            />
          )}
        >
          {children(ref as SceneEventSource)}
        </ErrorBoundary>
      </div>
    );
  }

  return (
    <div ref={ref} className={className} aria-label={label}>
      <CanvasFallback
        title={label}
        compact={compactFallback}
        onEnable3D={device.webgl && !device.force3D ? device.enable3D : undefined}
      />
    </div>
  );
}
