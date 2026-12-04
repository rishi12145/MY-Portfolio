"use client";

import { Cpu, RefreshCw, Sparkles } from "lucide-react";

interface FallbackProps {
  title?: string;
  subtitle?: string;
  onEnable3D?: () => void;
  onRetry?: () => void;
  compact?: boolean;
}

export function CanvasFallback({
  title = "Interactive 3D Canvas",
  subtitle = "Rendering streamlined architectural view for optimal device performance.",
  onEnable3D,
  onRetry,
  compact = false,
}: FallbackProps) {
  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[radial-gradient(circle_at_50%_35%,rgba(96,165,250,0.16),transparent_65%)] ${
        compact ? "p-4" : "p-8"
      }`}
    >
      <div className="relative flex items-center justify-center mb-3">
        <div className="h-14 w-14 rounded-full border border-blue-400/30 bg-blue-500/10 flex items-center justify-center animate-pulse">
          <Cpu className="h-6 w-6 text-blue-400" />
        </div>
        <div className="absolute h-24 w-24 rounded-full border border-violet-400/20" />
      </div>
      <p className="text-sm font-medium text-[var(--text-primary)] text-center">{title}</p>
      {!compact && (
        <p className="mt-1.5 text-xs text-[var(--text-muted)] text-center max-w-[260px] leading-relaxed">
          {subtitle}
        </p>
      )}
      {onEnable3D && (
        <button
          type="button"
          onClick={onEnable3D}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3.5 py-1.5 text-xs font-medium text-blue-300 hover:bg-blue-500/25 transition-colors cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Enable Interactive 3D
        </button>
      )}
      {onRetry && !onEnable3D && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-400/30 bg-slate-500/10 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-slate-500/20 transition-colors cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry WebGL
        </button>
      )}
    </div>
  );
}
