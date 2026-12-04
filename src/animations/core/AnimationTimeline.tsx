"use client";

import { Eye, EyeOff, Gauge, Pause, Play, RotateCcw } from "lucide-react";

export function AnimationTimeline({
  playing,
  speed,
  progress,
  stages,
  activeStage,
  showLabels,
  onTogglePlay,
  onReplay,
  onSpeedChange,
  onSelectStage,
  onToggleLabels,
}: {
  playing: boolean;
  speed: number;
  progress: number;
  stages: string[];
  activeStage: number;
  showLabels: boolean;
  onTogglePlay: () => void;
  onReplay: () => void;
  onSpeedChange: (speed: number) => void;
  onSelectStage: (idx: number) => void;
  onToggleLabels: () => void;
}) {
  const speeds = [0.5, 1, 1.5, 2];
  const completed = progress >= 0.995;

  return (
    <div className="space-y-4">
      {/* Progress Scrubber Bar */}
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-[width] duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      {/* Synchronized Stage Indicator Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {stages.map((label, idx) => {
          const current = idx === activeStage && !completed;
          const passed = idx < activeStage || completed;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onSelectStage(idx)}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono leading-normal border transition-all cursor-pointer ${
                current
                  ? "bg-blue-500/25 border-blue-400/75 text-white shadow-sm shadow-blue-500/20"
                  : passed
                  ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
                  : "bg-black/45 border-white/12 text-slate-300 hover:text-white"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full shrink-0 ${
                  current ? "bg-cyan-400 animate-ping" : passed ? "bg-emerald-400" : "bg-slate-500"
                }`}
              />
              <span>
                {idx + 1}. {label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "Pause" : completed ? "Play Again" : "Play"}
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay
          </button>

          <button
            type="button"
            onClick={onToggleLabels}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {showLabels ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showLabels ? "Hide Labels" : "Show Labels"}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 mr-1">
            <Gauge className="h-3.5 w-3.5" />
            Speed
          </span>
          {speeds.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSpeedChange(s)}
              className={`rounded-full px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
                speed === s
                  ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200"
                  : "border-white/10 bg-black/40 text-slate-400 hover:text-white"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
